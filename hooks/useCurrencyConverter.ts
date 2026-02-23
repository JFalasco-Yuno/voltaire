import { useMemo } from 'react';
import { CURRENCIES } from '@/data/currencies';

export const LOCALE_MAP: Record<string, string> = {
  EUR: 'fr-FR',
  USD: 'en-US',
  GBP: 'en-GB',
  BRL: 'pt-BR',
  MXN: 'es-MX',
  ARS: 'es-AR',
  COP: 'es-CO',
  JPY: 'ja-JP',
};

interface CurrencyConverterResult {
  convertedAmount: number;
  formattedPrice: string;
  customerRate: number;
  midMarketRate: number;
  markupPercent: number;
  rateDisplay: string;
}

export function useCurrencyConverter(
  amountEUR: number,
  targetCurrencyCode: string
): CurrencyConverterResult {
  return useMemo(() => {
    if (targetCurrencyCode === 'EUR') {
      return {
        convertedAmount: amountEUR,
        formattedPrice: new Intl.NumberFormat(LOCALE_MAP['EUR'], {
          style: 'currency',
          currency: 'EUR',
        }).format(amountEUR),
        customerRate: 1.0,
        midMarketRate: 1.0,
        markupPercent: 0,
        rateDisplay: '1 EUR = 1.00 EUR',
      };
    }

    const currency = CURRENCIES.find((c) => c.code === targetCurrencyCode);

    if (!currency) {
      return {
        convertedAmount: amountEUR,
        formattedPrice: amountEUR.toString(),
        customerRate: 1.0,
        midMarketRate: 1.0,
        markupPercent: 3,
        rateDisplay: '',
      };
    }

    const convertedAmount = amountEUR * currency.customerRate;
    const locale = LOCALE_MAP[currency.code] ?? 'en-US';

    const formattedPrice = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency.code,
    }).format(convertedAmount);

    const rateDisplay = `1 EUR = ${currency.customerRate.toFixed(2)} ${currency.code}`;

    return {
      convertedAmount,
      formattedPrice,
      customerRate: currency.customerRate,
      midMarketRate: currency.midMarketRate,
      markupPercent: 3,
      rateDisplay,
    };
  }, [amountEUR, targetCurrencyCode]);
}
