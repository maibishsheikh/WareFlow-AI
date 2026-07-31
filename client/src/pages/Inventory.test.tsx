import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import Inventory from './Inventory';

// Mock Sonner toast
vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
    info: vi.fn(),
  },
}));

describe('Inventory Page Component', () => {
  it('renders inventory page header and SKU table', () => {
    render(<Inventory />);

    expect(
      screen.getByRole('heading', { name: /SKU Inventory Matrix/i })
    ).toBeInTheDocument();
    expect(screen.getByText('SKU-1001')).toBeInTheDocument();
    expect(screen.getByText('Eco Solar Battery Module 48V')).toBeInTheDocument();
  });

  it('filters SKUs when user types into search input', async () => {
    render(<Inventory />);

    const searchInput = screen.getByLabelText(/Filter SKUs by code, name, or supplier/i);
    fireEvent.change(searchInput, { target: { value: 'HVAC' } });

    await waitFor(() => {
      expect(screen.getByText('SKU-1002')).toBeInTheDocument();
      expect(screen.queryByText('SKU-1001')).not.toBeInTheDocument();
    });
  });

  it('opens stock adjustment modal when clicking adjust button', async () => {
    render(<Inventory />);

    const adjustButtons = screen.getAllByRole('button', { name: /Adjust stock level/i });
    fireEvent.click(adjustButtons[0]);

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText(/Stock Adjustment: SKU-1001/i)).toBeInTheDocument();
    });
  });
});
