'use client';

import { useState } from 'react';
import { Phone } from 'lucide-react';
import PackageSummary from '@/components/PackageSummary';
import CountrySelector from '@/components/CountrySelector';
import CurrencyDisplay from '@/components/CurrencyDisplay';
import CurrencyComparison from '@/components/CurrencyComparison';
import PaymentMethods from '@/components/PaymentMethods';
import PriceLockTimer from '@/components/PriceLockTimer';
import Logo from '@/components/Logo';
import { TRAVEL_PACKAGE } from '@/data/travelPackage';
import { COUNTRIES } from '@/data/countries';
import { useCurrencyConverter } from '@/hooks/useCurrencyConverter';

export default function Home() {
  const [selectedCountry, setSelectedCountry] = useState('');
  const selectedCountryData = COUNTRIES.find((country) => country.code === selectedCountry);
  const currencyCode = selectedCountryData?.currencyCode ?? 'EUR';
  const { customerRate } = useCurrencyConverter(TRAVEL_PACKAGE.basePriceEUR, currencyCode);

  return (
    <div className="min-h-screen bg-brand-cream">
      <nav className="w-full border-b border-brand-gold/30 bg-white px-8 py-4">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
          <Logo />
          <div className="flex items-center gap-2 text-sm text-brand-slate">
            <Phone size={14} />
            <span>Need help? +33 1 23 45 67 89</span>
          </div>
        </div>
      </nav>

      <section
        className="relative h-64 bg-cover bg-center"
        style={{ backgroundImage: `url(${TRAVEL_PACKAGE.imageUrl})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative mx-auto flex h-full w-full max-w-6xl items-end px-6 pb-10">
          <div>
            <h1 className="font-serif text-4xl text-white">{TRAVEL_PACKAGE.name}</h1>
            <p className="mt-2 text-lg text-brand-gold-light">{TRAVEL_PACKAGE.destination}</p>
          </div>
        </div>
      </section>

      <main className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-6 py-10 lg:grid-cols-5">
        <div className="space-y-8 lg:col-span-3">
          <section>
            <PackageSummary showImage={false} />
          </section>

          <section>
            <h2 className="mb-4 font-serif text-2xl text-brand-navy">Currency Comparison</h2>
            <CurrencyComparison basePriceEUR={TRAVEL_PACKAGE.basePriceEUR} />
          </section>

          <section>
            <h2 className="mb-4 font-serif text-2xl text-brand-navy">Payment Methods</h2>
            <PaymentMethods selectedCountryCode={selectedCountry} />
          </section>
        </div>

        <aside className="lg:col-span-2">
          <div className="card sticky top-6 rounded-2xl border-l-4 border-brand-gold p-6">
            <p className="text-xs font-semibold tracking-widest text-brand-gold">YOUR BOOKING</p>
            <h2 className="mt-2 font-serif text-xl text-brand-navy">{TRAVEL_PACKAGE.name}</h2>

            <div className="mt-6">
              <CountrySelector selectedCountry={selectedCountry} onChange={setSelectedCountry} />
            </div>

            <div className="mt-6">
              <CurrencyDisplay
                selectedCountryCode={selectedCountry}
                basePriceEUR={TRAVEL_PACKAGE.basePriceEUR}
                showPriceLockTimer={false}
              />
            </div>

            {selectedCountry ? (
              <div className="mt-4">
                <PriceLockTimer currentRate={customerRate} currencyCode={currencyCode} />
              </div>
            ) : null}

            <hr className="my-6 border-brand-gold/30" />

            <button type="button" className="btn-primary w-full text-lg">
              Complete Booking →
            </button>

            <p className="mt-4 text-center text-xs text-slate-400">
              🔒 Secure · ✈️ IATA · 💳 Encrypted
            </p>
          </div>
        </aside>
      </main>

      <footer className="bg-brand-navy py-6 text-center text-sm text-white">
        © 2025 Voltaire Travel · All prices shown in local currency are estimates based on current
        exchange rates
      </footer>
    </div>
  );
}
