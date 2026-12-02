import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DonationPanel } from '../components/donation-panel';
describe('DonationPanel',()=>{it('starts with a £25 selection and disables payments in preview',()=>{render(<DonationPanel/>);expect(screen.getByRole('button',{name:/£25$/})).toHaveAttribute('aria-pressed','true');expect(screen.getByRole('button',{name:/coming soon/i})).toBeDisabled();});it('allows a custom amount',()=>{render(<DonationPanel/>);fireEvent.change(screen.getByLabelText(/own amount/i),{target:{value:'42'}});expect(screen.getByRole('button',{name:/£42.00/})).toBeDisabled();});});
