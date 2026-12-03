/**
 * Custom Chart.js plugin to render bold data labels on Line, Bar, Horizontal Bar,
 * and Doughnut charts without external dependencies.
 */
export const boldDataLabelsPlugin = {
  id: 'boldDataLabels',
  afterDatasetsDraw(chart) {
    const { ctx, config } = chart;
    const chartType = config.type;
    const isHorizontal = config.options?.indexAxis === 'y';
    const isStacked = Boolean(config.options?.scales?.x?.stacked || config.options?.scales?.y?.stacked);

    ctx.save();
    ctx.font = '700 11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (chartType === 'doughnut' || chartType === 'pie') {
      const dataset = chart.data.datasets[0];
      const meta = chart.getDatasetMeta(0);
      if (!dataset || !meta || meta.hidden) {
        ctx.restore();
        return;
      }
      const total = dataset.data.reduce((sum, v) => sum + (Number(v) || 0), 0);
      meta.data.forEach((arc, index) => {
        const val = Number(dataset.data[index]) || 0;
        if (val <= 0 || total <= 0) return;
        const angle = arc.endAngle - arc.startAngle;
        if (angle < 0.22) return; // skip tiny slices to avoid overlap
        const pos = arc.tooltipPosition();
        const pct = ((val / total) * 100).toFixed(1);
        const label = `${val.toLocaleString()} (${pct}%)`;
        ctx.lineWidth = 3;
        ctx.strokeStyle = 'rgba(28, 25, 23, 0.75)';
        ctx.strokeText(label, pos.x, pos.y);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(label, pos.x, pos.y);
      });
      ctx.restore();
      return;
    }

    if (chartType === 'bar') {
      chart.data.datasets.forEach((dataset, datasetIndex) => {
        const meta = chart.getDatasetMeta(datasetIndex);
        if (meta.hidden) return;

        meta.data.forEach((bar, index) => {
          const val = Number(dataset.data[index]) || 0;
          if (val <= 0) return;

          if (isHorizontal) {
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#1c1917';
            ctx.fillText(val.toLocaleString(), bar.x + 6, bar.y);
          } else if (isStacked) {
            const height = Math.abs(bar.base - bar.y);
            if (height >= 16) {
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillStyle = '#ffffff';
              ctx.fillText(val.toLocaleString(), bar.x, bar.y + height / 2);
            }
          } else {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'bottom';
            ctx.fillStyle = '#1c1917';
            ctx.fillText(val.toLocaleString(), bar.x, bar.y - 4);
          }
        });
      });

      // Draw stacked column totals on top
      if (isStacked && !isHorizontal && chart.data.datasets.length > 0) {
        const numPoints = chart.data.datasets[0].data.length;
        for (let i = 0; i < numPoints; i++) {
          let sum = 0;
          let topY = null;
          let xPos = null;
          chart.data.datasets.forEach((ds, dsIdx) => {
            const meta = chart.getDatasetMeta(dsIdx);
            if (!meta.hidden && meta.data[i]) {
              sum += Number(ds.data[i]) || 0;
              const bar = meta.data[i];
              if (topY === null || bar.y < topY) topY = bar.y;
              xPos = bar.x;
            }
          });
          if (sum > 0 && topY !== null && xPos !== null) {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'bottom';
            ctx.fillStyle = '#1c1917';
            ctx.fillText(sum.toLocaleString(), xPos, topY - 4);
          }
        }
      }

      ctx.restore();
      return;
    }

    if (chartType === 'line') {
      const visibleDatasets = chart.data.datasets.filter((_, idx) => !chart.getDatasetMeta(idx).hidden);
      const isMulti = visibleDatasets.length > 1;
      ctx.font = isMulti ? '700 10px Inter, sans-serif' : '700 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';

      chart.data.datasets.forEach((dataset, datasetIndex) => {
        const meta = chart.getDatasetMeta(datasetIndex);
        if (meta.hidden) return;
        const color = dataset.borderColor || '#1c1917';

        meta.data.forEach((point, index) => {
          const val = Number(dataset.data[index]) || 0;
          if (val <= 0) return;
          const label = val.toLocaleString();
          ctx.lineWidth = 3;
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
          ctx.strokeText(label, point.x, point.y - 7);
          ctx.fillStyle = isMulti ? color : '#1c1917';
          ctx.fillText(label, point.x, point.y - 7);
        });
      });
    }

    ctx.restore();
  }
};
