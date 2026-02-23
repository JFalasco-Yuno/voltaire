import { Country } from '@/types';

export const COUNTRIES: Country[] = [
  {
    code: 'FR',
    name: 'France',
    flag: '🇫🇷',
    currencyCode: 'EUR',
    paymentMethods: [
      { id: 'credit-card', name: 'Credit Card', description: 'Pay with Visa, Mastercard, or Amex', isPopular: true },
      { id: 'wire-transfer', name: 'Wire Transfer', description: 'Direct bank-to-bank transfer', isPopular: false },
      { id: 'paypal', name: 'PayPal', description: 'Pay via your PayPal account', isPopular: false },
    ],
  },
  {
    code: 'BR',
    name: 'Brazil',
    flag: '🇧🇷',
    currencyCode: 'BRL',
    paymentMethods: [
      { id: 'credit-card', name: 'Credit Card', description: 'Pay with Visa, Mastercard, or Amex', isPopular: false },
      { id: 'pix', name: 'PIX', description: 'Instant bank transfer via Brazil\'s national payment system', isPopular: true },
      { id: 'boleto', name: 'Boleto Bancário', description: 'Cash voucher paid at banks or lottery outlets', isPopular: false },
    ],
  },
  {
    code: 'MX',
    name: 'Mexico',
    flag: '🇲🇽',
    currencyCode: 'MXN',
    paymentMethods: [
      { id: 'credit-card', name: 'Credit Card', description: 'Pay with Visa, Mastercard, or Amex', isPopular: false },
      { id: 'oxxo', name: 'OXXO', description: 'Cash payment at OXXO convenience stores nationwide', isPopular: true },
      { id: 'spei', name: 'SPEI', description: 'Interbank electronic transfer within Mexico', isPopular: false },
    ],
  },
  {
    code: 'AR',
    name: 'Argentina',
    flag: '🇦🇷',
    currencyCode: 'ARS',
    paymentMethods: [
      { id: 'credit-card', name: 'Credit Card', description: 'Pay with Visa, Mastercard, or Amex', isPopular: true },
      { id: 'rapipago', name: 'Rapipago', description: 'Cash payment at Rapipago network locations', isPopular: false },
      { id: 'pago-facil', name: 'Pago Fácil', description: 'Cash payment at Pago Fácil kiosks', isPopular: false },
    ],
  },
  {
    code: 'CO',
    name: 'Colombia',
    flag: '🇨🇴',
    currencyCode: 'COP',
    paymentMethods: [
      { id: 'credit-card', name: 'Credit Card', description: 'Pay with Visa, Mastercard, or Amex', isPopular: false },
      { id: 'pse', name: 'PSE', description: 'Online bank transfer via Colombia\'s PSE network', isPopular: true },
      { id: 'efecty', name: 'Efecty', description: 'Cash payment at Efecty locations across Colombia', isPopular: false },
    ],
  },
  {
    code: 'US',
    name: 'United States',
    flag: '🇺🇸',
    currencyCode: 'USD',
    paymentMethods: [
      { id: 'credit-card', name: 'Credit Card', description: 'Pay with Visa, Mastercard, or Amex', isPopular: true },
      { id: 'ach', name: 'ACH Bank Transfer', description: 'Direct debit from a US bank account', isPopular: false },
      { id: 'paypal', name: 'PayPal', description: 'Pay via your PayPal account', isPopular: false },
    ],
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    flag: '🇬🇧',
    currencyCode: 'GBP',
    paymentMethods: [
      { id: 'credit-card', name: 'Credit Card', description: 'Pay with Visa, Mastercard, or Amex', isPopular: true },
      { id: 'bank-transfer', name: 'Bank Transfer', description: 'Faster Payments bank transfer', isPopular: false },
      { id: 'paypal', name: 'PayPal', description: 'Pay via your PayPal account', isPopular: false },
    ],
  },
  {
    code: 'JP',
    name: 'Japan',
    flag: '🇯🇵',
    currencyCode: 'JPY',
    paymentMethods: [
      { id: 'credit-card', name: 'Credit Card', description: 'Pay with Visa, Mastercard, or Amex', isPopular: true },
      { id: 'bank-transfer', name: 'Bank Transfer', description: 'Direct bank transfer via Japanese banking network', isPopular: false },
      { id: 'convenience-store', name: 'Convenience Store Payment', description: 'Pay in cash at FamilyMart, Lawson, or 7-Eleven', isPopular: false },
    ],
  },
];
