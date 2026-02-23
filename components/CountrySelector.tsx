import { Globe } from 'lucide-react';
import { COUNTRIES } from '@/data/countries';

interface CountrySelectorProps {
  selectedCountry: string;
  onChange: (countryCode: string) => void;
}

export default function CountrySelector({ selectedCountry, onChange }: CountrySelectorProps) {
  return (
    <div className="w-full">
      <label
        htmlFor="country-select"
        style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}
      >
        <Globe size={16} />
        <span>Select Your Country</span>
      </label>
      <select
        id="country-select"
        value={selectedCountry}
        onChange={(e) => onChange(e.target.value)}
        className="w-full"
        style={{ padding: '8px', borderRadius: '6px', border: '1px solid #d1d5db' }}
      >
        <option value="">-- Select your country --</option>
        {COUNTRIES.map((country) => (
          <option key={country.code} value={country.code}>
            {country.flag} {country.name}
          </option>
        ))}
      </select>
    </div>
  );
}
