'use client';
import React from 'react';
import { useState } from 'react';
export function DonationPanel() {
  const [amount, setAmount] = useState('25');
  const [custom, setCustom] = useState(false);
  const valid = Number(amount) >= 1 && Number.isFinite(Number(amount));
  return (
    <section className="donation-panel" aria-labelledby="donate-title">
      <span className="eyebrow">Make a difference</span>
      <h2 id="donate-title">Be part of the story.</h2>
      <p>Choose an amount to support our playground appeal.</p>
      <div className="amount-grid" role="group" aria-label="Donation amount">
        {[10, 25, 50, 100].map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={!custom && amount === String(n)}
            onClick={() => {
              setAmount(String(n));
              setCustom(false);
            }}
          >
            £{n}
          </button>
        ))}
      </div>
      <label htmlFor="custom-amount">Or enter your own amount (£)</label>
      <input
        id="custom-amount"
        type="number"
        min="1"
        step="0.01"
        value={custom ? amount : ''}
        placeholder="Other amount"
        onChange={(e) => {
          setCustom(true);
          setAmount(e.target.value);
        }}
      />
      <button className="donate-button" disabled aria-describedby="donate-note">
        Donate {valid ? `£${Number(amount).toFixed(2)}` : ''} — coming soon
      </button>
      <p id="donate-note" className="disclaimer">
        Design preview only. Payments are not yet enabled.
      </p>
    </section>
  );
}
