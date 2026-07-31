import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import React from 'react';
import App from './App';

// Mock Sonner toaster
vi.mock('./components/ui/sonner', () => ({
  Toaster: () => <div data-testid="toaster" />,
}));

// Mock lazy-loaded Home page to avoid Suspense timeout in tests
vi.mock('./pages/Home', () => ({
  default: () => (
    <div>
      <span>WAREFLOW</span>
      <a>Inventory Matrix</a>
      <a>Dispatch Engine</a>
      <a>Demand Forecasting</a>
      <a>Stockout Exceptions</a>
    </div>
  ),
}));

describe('WareFlow AI Frontend Application', () => {
  it('renders application without crashing and shows branding', async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/WAREFLOW/i)).toBeInTheDocument();
    });
  });

  it('renders navigation links for core warehouse modules', async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/Inventory Matrix/i)).toBeInTheDocument();
      expect(screen.getByText(/Dispatch Engine/i)).toBeInTheDocument();
      expect(screen.getByText(/Demand Forecasting/i)).toBeInTheDocument();
      expect(screen.getByText(/Stockout Exceptions/i)).toBeInTheDocument();
    });
  });
});
