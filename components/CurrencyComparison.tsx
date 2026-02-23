'use client';

import { useState, useMemo } from 'react';
import { Star, TrendingUp, TrendingDown } from 'lucide-react';
import { CURRENCIES } from '@/data/currencies';
import { useCurrencyConverter } from '@/hooks/useCurrencyConverter';

const MAX_PINS = 3;

interface CurrencyCardProps {
  currencyCode: string;
  basePriceEUR: number;
  trend: number;
  isPinned: boolean;
  onTogglePin: (code: string) => void;
  atPinLimit: boolean;
}

function CurrencyCard({
  currencyCode,
  basePriceEUR,
  trend,
  isPinned,
  onTogglePin,
  atPinLimit,
}: CurrencyCardProps) {
  const currency = CURRENCIES.find((c) => c.code === currencyCode)!;
  const { formattedPrice, rateDisplay } = useCurrencyConverter(basePriceEUR, currencyCode);

  const isPositive = trend >= 0;
  const trendLabel = `${isPositive ? '+' : ''}${trend.toFixed(2)}%`;

  return (
    <div
      style={{
        border: isPinned ? '2px solid #2563eb' : '1px solid #e5e7eb',
        borderRadius: '8px',
        padding: '12px',
        background: isPinned ? '#eff6ff' : '#fff',
        position: 'relative',
      }}
    >
      {/* Header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <span style={{ fontSize: '18px' }}>{currency.flag}</span>{' '}
          <strong>{currency.code}</strong>{' '}
          <span style={{ color: '#6b7280', fontSize: '13px' }}>{currency.name}</span>
        </div>
        <button
          onClick={() => onTogglePin(currencyCode)}
          disabled={!isPinned && atPinLimit}
          title={isPinned ? 'Unpin' : atPinLimit ? 'Max 3 pinned' : 'Pin'}
          style={{
            background: 'none',
            border: 'none',
            cursor: !isPinned && atPinLimit ? 'not-allowed' : 'pointer',
            padding: '2px',
            color: isPinned ? '#2563eb' : '#9ca3af',
            opacity: !isPinned && atPinLimit ? 0.4 : 1,
          }}
          aria-label={isPinned ? `Unpin ${currencyCode}` : `Pin ${currencyCode}`}
        >
          <Star size={16} fill={isPinned ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Price */}
      <div style={{ fontSize: '20px', fontWeight: 700, margin: '8px 0 2px' }}>
        {formattedPrice}
      </div>

      {/* Rate */}
      <div style={{ fontSize: '12px', color: '#6b7280' }}>{rateDisplay}</div>

      {/* Trend badge */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '3px',
          marginTop: '8px',
          padding: '2px 6px',
          borderRadius: '4px',
          fontSize: '12px',
          fontWeight: 600,
          background: isPositive ? '#dcfce7' : '#fee2e2',
          color: isPositive ? '#15803d' : '#b91c1c',
        }}
      >
        {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
        {trendLabel} 24h
      </div>
    </div>
  );
}

interface CurrencyComparisonProps {
  basePriceEUR: number;
}

export default function CurrencyComparison({ basePriceEUR }: CurrencyComparisonProps) {
  const [pinnedCurrencies, setPinnedCurrencies] = useState<string[]>([]);
  const atPinLimit = pinnedCurrencies.length >= MAX_PINS;

  // Generate mock 24hr trends once on mount — range: -2.5% to +2.5%
  const trends = useMemo<Record<string, number>>(() => {
    return Object.fromEntries(
      CURRENCIES.map((c) => [c.code, parseFloat(((Math.random() * 5) - 2.5).toFixed(2))])
    );
  }, []);

  const togglePin = (code: string) => {
    setPinnedCurrencies((prev) => {
      if (prev.includes(code)) return prev.filter((c) => c !== code);
      if (prev.length >= MAX_PINS) return prev;
      return [...prev, code];
    });
  };

  // Pinned currencies float to the top; order within each group is stable
  const sortedCodes = useMemo(() => {
    return [...CURRENCIES]
      .sort((a, b) => {
        const aPinned = pinnedCurrencies.includes(a.code) ? 0 : 1;
        const bPinned = pinnedCurrencies.includes(b.code) ? 0 : 1;
        return aPinned - bPinned;
      })
      .map((c) => c.code);
  }, [pinnedCurrencies]);

  return (
    <div style={{ marginTop: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h2 style={{ margin: 0 }}>Price Comparison Across Currencies</h2>
        {atPinLimit && (
          <span style={{ fontSize: '13px', color: '#b91c1c' }}>
            Max 3 currencies pinned
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {sortedCodes.map((code) => (
          <CurrencyCard
            key={code}
            currencyCode={code}
            basePriceEUR={basePriceEUR}
            trend={trends[code]}
            isPinned={pinnedCurrencies.includes(code)}
            onTogglePin={togglePin}
            atPinLimit={atPinLimit}
          />
        ))}
      </div>
    </div>
  );
}
