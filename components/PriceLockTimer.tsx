'use client';

import { useEffect, useState } from 'react';
import { usePriceLock } from '@/hooks/usePriceLock';

interface PriceLockTimerProps {
  currentRate: number;
  currencyCode: string;
}

type LockUIState = 'idle' | 'locked' | 'expired';

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export default function PriceLockTimer({ currentRate, currencyCode }: PriceLockTimerProps) {
  const { isLocked, lockedRate, secondsRemaining, lockRate, unlockRate } = usePriceLock();
  const [uiState, setUiState] = useState<LockUIState>('idle');

  // Detect natural expiration: hook clears isLocked+secondsRemaining while we thought we were locked
  useEffect(() => {
    if (uiState === 'locked' && !isLocked && secondsRemaining === 0) {
      setUiState('expired');
    }
  }, [isLocked, secondsRemaining, uiState]);

  const handleLock = () => {
    lockRate(currentRate);
    setUiState('locked');
  };

  const handleUnlock = () => {
    unlockRate();
    setUiState('idle');
  };

  const handleRelock = () => {
    lockRate(currentRate);
    setUiState('locked');
  };

  if (uiState === 'idle') {
    return (
      <button
        onClick={handleLock}
        style={{
          width: '100%',
          marginTop: '12px',
          padding: '10px 16px',
          background: '#1e40af',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          fontWeight: 600,
          fontSize: '14px',
          cursor: 'pointer',
          boxSizing: 'border-box',
        }}
      >
        🔒 Lock this rate for 15 minutes
      </button>
    );
  }

  if (uiState === 'expired') {
    return (
      <div
        style={{
          width: '100%',
          marginTop: '12px',
          padding: '12px',
          background: '#fef3c7',
          border: '1px solid #fcd34d',
          borderRadius: '8px',
          boxSizing: 'border-box',
        }}
      >
        <p style={{ margin: '0 0 8px', fontSize: '14px', color: '#92400e' }}>
          ⚠️ Rate expired. Refresh to get the latest rate.
        </p>
        <button
          onClick={handleRelock}
          style={{
            padding: '6px 12px',
            background: '#1e40af',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 600,
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          🔒 Lock new rate
        </button>
      </div>
    );
  }

  // locked state
  return (
    <div
      style={{
        width: '100%',
        marginTop: '12px',
        padding: '12px',
        background: '#dcfce7',
        border: '1px solid #86efac',
        borderRadius: '8px',
        boxSizing: 'border-box',
      }}
    >
      <p style={{ margin: '0 0 4px', fontWeight: 700, fontSize: '14px', color: '#15803d' }}>
        ✅ Rate Locked: 1 EUR = {lockedRate?.toFixed(2)} {currencyCode}
      </p>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px',
        }}
      >
        <span style={{ fontSize: '13px', color: '#166534' }}>
          {formatTime(secondsRemaining)} remaining
        </span>
        <button
          onClick={handleUnlock}
          style={{
            padding: '4px 10px',
            background: 'transparent',
            color: '#166534',
            border: '1px solid #86efac',
            borderRadius: '6px',
            fontSize: '13px',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Unlock
        </button>
      </div>
    </div>
  );
}
