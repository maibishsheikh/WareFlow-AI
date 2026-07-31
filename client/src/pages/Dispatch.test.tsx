import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import Dispatch from './Dispatch';

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
    info: vi.fn(),
  },
}));

describe('Dispatch Page Component', () => {
  it('renders dispatch wave planner header and wave queue', () => {
    render(<Dispatch />);

    expect(
      screen.getByRole('heading', { name: /Route-Aware Dispatch Wave Planner/i })
    ).toBeInTheDocument();
    // Wave name appears in both the list card and the inspector, so use getAllByText
    const waveElements = screen.getAllByText('Wave #104 (Express North Corridor)');
    expect(waveElements.length).toBeGreaterThanOrEqual(1);
  });

  it('selects wave and shows manifest details in inspector panel', async () => {
    render(<Dispatch />);

    // Click on Wave #105 in the list - use the button role element
    const waveButtons = screen.getAllByRole('button', { name: /Select dispatch wave WAVE-105/i });
    fireEvent.click(waveButtons[0]);

    await waitFor(() => {
      // Inspector should now show Wave #105 details
      expect(screen.getByText('Route Metro-East')).toBeInTheDocument();
      expect(screen.getByText('Coolant Fluid 50L')).toBeInTheDocument();
    });
  });
});
