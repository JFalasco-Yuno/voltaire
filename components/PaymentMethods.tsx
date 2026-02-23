'use client';

import { CreditCard, Zap, Building2, Banknote } from 'lucide-react';
import { COUNTRIES } from '@/data/countries';
import type { PaymentMethod } from '@/types';

const INSTANT_TRANSFER_IDS = new Set(['pix', 'spei']);
const BANK_TRANSFER_IDS = new Set(['wire-transfer', 'bank-transfer', 'ach', 'pse']);
const CASH_IDS = new Set(['boleto', 'oxxo', 'rapipago', 'pago-facil', 'efecty', 'convenience-store']);

function methodIcon(method: PaymentMethod) {
  if (INSTANT_TRANSFER_IDS.has(method.id)) return <Zap size={20} />;
  if (BANK_TRANSFER_IDS.has(method.id)) return <Building2 size={20} />;
  if (CASH_IDS.has(method.id)) return <Banknote size={20} />;
  return <CreditCard size={20} />;
}

interface PaymentMethodsProps {
  selectedCountryCode: string;
}

export default function PaymentMethods({ selectedCountryCode }: PaymentMethodsProps) {
  if (!selectedCountryCode) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6b7280' }}>
        <CreditCard size={18} />
        <p style={{ margin: 0 }}>Select your country above to see available payment methods</p>
      </div>
    );
  }

  const country = COUNTRIES.find((c) => c.code === selectedCountryCode);
  if (!country) return null;

  return (
    <div style={{ marginTop: '24px' }}>
      <h3 style={{ margin: '0 0 12px' }}>Pay in {country.name} with:</h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {country.paymentMethods.map((method) => (
          <div
            key={method.id}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '12px',
              background: '#fff',
            }}
          >
            <div style={{ color: '#4b5563', flexShrink: 0, marginTop: '2px' }}>
              {methodIcon(method)}
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <strong>{method.name}</strong>
                {method.isPopular && (
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      background: '#fef9c3',
                      color: '#854d0e',
                      border: '1px solid #fde68a',
                      borderRadius: '4px',
                      padding: '1px 6px',
                    }}
                  >
                    ⭐ Most Popular
                  </span>
                )}
              </div>
              <p style={{ margin: '3px 0 0', fontSize: '13px', color: '#6b7280' }}>
                {method.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <p style={{ marginTop: '14px', fontSize: '12px', color: '#6b7280' }}>
        🔒 All transactions secured with 256-bit SSL encryption
      </p>
    </div>
  );
}
