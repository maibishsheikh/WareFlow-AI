import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import IndustrialKPICard from './IndustrialKPICard';

describe('IndustrialKPICard Component', () => {
  it('renders title, value, and unit correctly', () => {
    render(
      <IndustrialKPICard
        title="Operational Health Score"
        value="94.2"
        unit="%"
        status="optimal"
      />
    );

    expect(screen.getByText('Operational Health Score')).toBeInTheDocument();
    expect(screen.getByText('94.2')).toBeInTheDocument();
    expect(screen.getByText('%')).toBeInTheDocument();
  });

  it('renders positive trend indicator when trend is positive', () => {
    render(
      <IndustrialKPICard
        title="Efficiency"
        value="98"
        trend={2.4}
        status="optimal"
      />
    );

    expect(screen.getByText('+2.4% vs yesterday')).toBeInTheDocument();
  });

  it('renders AI insight callout when provided', () => {
    render(
      <IndustrialKPICard
        title="Stockout Risk"
        value="HIGH"
        status="danger"
        aiInsight="3 SKUs critical safety stock"
      />
    );

    expect(screen.getByText('3 SKUs critical safety stock')).toBeInTheDocument();
  });
});
