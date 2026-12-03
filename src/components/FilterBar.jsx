import React from 'react';
import { RotateCcw } from 'lucide-react';
import MultiSelectFilter from './MultiSelectFilter';

export default function FilterBar({
  filters,
  setFilters,
  years,
  months,
  seasons,
  zones,
  wards,
  onReset,
}) {
  const hasActiveFilters =
    filters.year.length > 0 ||
    filters.season.length > 0 ||
    filters.month.length > 0 ||
    filters.zone.length > 0 ||
    filters.prabhag.length > 0;

  return (
    <div className="filter-card">
      <div className="filter-row">
        {/* YEAR Multi-Select */}
        <MultiSelectFilter
          label="YEAR"
          options={years}
          selectedValues={filters.year}
          onChange={(val) => setFilters((prev) => ({ ...prev, year: val }))}
        />

        {/* SEASON Multi-Select */}
        <MultiSelectFilter
          label="SEASON"
          options={seasons}
          selectedValues={filters.season}
          onChange={(val) => setFilters((prev) => ({ ...prev, season: val }))}
        />

        {/* MONTH Multi-Select */}
        <MultiSelectFilter
          label="MONTH"
          options={months}
          selectedValues={filters.month}
          onChange={(val) => setFilters((prev) => ({ ...prev, month: val }))}
        />

        {/* ZONE Multi-Select */}
        <MultiSelectFilter
          label="ZONE"
          options={zones}
          selectedValues={filters.zone}
          onChange={(val) => setFilters((prev) => ({ ...prev, zone: val }))}
        />

        {/* PRABHAG (Renamed from WARD) Multi-Select */}
        <MultiSelectFilter
          label="PRABHAG"
          options={wards}
          selectedValues={filters.prabhag}
          onChange={(val) => setFilters((prev) => ({ ...prev, prabhag: val }))}
        />

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <button
            className="btn-clear"
            onClick={onReset}
            style={{
              background: '#fef2f2',
              borderColor: '#fca5a5',
              color: '#dc2626',
            }}
          >
            <RotateCcw size={13} style={{ display: 'inline', marginRight: '0.3rem' }} /> Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
