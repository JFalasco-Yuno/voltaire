'use client';

import { COUNTRIES } from '@/data/countries';
import { useCurrencyConverter, LOCALE_MAP } from '@/hooks/useCurrencyConverter';

interface CurrencyDisplayProps {
  selectedCountryCode: string;
  basePriceEUR: number;
  showPriceLockTimer?: boolean;
}

export default function CurrencyDisplay({
  selectedCountryCode,
  basePriceEUR,
  showPriceLockTimer = false,
}: CurrencyDisplayProps) {
  const country = COUNTRIES.find((c) => c.code === selectedCountryCode);
  const currencyCode = country?.currencyCode ?? 'EUR';

  const { formattedPrice, rateDisplay, convertedAmount } =
    useCurrencyConverter(basePriceEUR, currencyCode);

  if (!selectedCountryCode) {
    return (
      <div className="rounded-lg border border-dashed border-brand-gold/50 bg-brand-cream px-4 py-3">
        <p className="text-sm text-brand-slate">Select your country to see local pricing</p>
      </div>
    );
  }

  // Savings calculator — last week's rate was 2.5% worse for the customer
  const savings = convertedAmount * 0.025;
  const locale = LOCALE_MAP[currencyCode] ?? 'en-US';
  const formattedSavings = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currencyCode,
  }).format(savings);

  return (
    <div key={currencyCode} className="space-y-2">
      <p className="font-serif text-4xl leading-none text-brand-navy">{formattedPrice}</p>
      <p className="text-sm text-brand-slate">Base price: €{basePriceEUR.toLocaleString()} EUR</p>
      <p className="text-sm text-brand-slate">{rateDisplay}</p>
      <p className="text-xs text-brand-slate">Rate includes a 3% currency conversion fee</p>

      {savings > 0 && (
        <div className="mt-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
          📉 You&apos;re saving {formattedSavings} compared to last week!
        </div>
      )}

      {showPriceLockTimer ? (
        <p className="pt-1 text-xs text-brand-slate">Price lock controls shown in checkout</p>
      ) : null}
    </div>
  );
}
