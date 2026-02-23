import Image from 'next/image';
import { MapPin, Clock, CheckCircle } from 'lucide-react';
import { TRAVEL_PACKAGE } from '@/data/travelPackage';

interface PackageSummaryProps {
  showImage?: boolean;
}

export default function PackageSummary({ showImage = true }: PackageSummaryProps) {
  const pkg = TRAVEL_PACKAGE;

  return (
    <div className="card overflow-hidden">
      {showImage && (
        <div className="relative h-72 w-full">
          <Image
            src={pkg.imageUrl}
            alt={pkg.name}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      <div className="p-6">
        <h1 className="font-serif text-3xl text-brand-navy">{pkg.name}</h1>

        <div className="mt-4 space-y-2 text-sm text-brand-slate">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-brand-gold" />
            <span>{pkg.destination}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-brand-gold" />
            <span>{pkg.duration}</span>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="mb-3 font-serif text-2xl text-brand-navy">What&apos;s Included</h2>
          <ul className="space-y-2 text-brand-slate">
            {pkg.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2">
                <CheckCircle size={16} className="mt-0.5 shrink-0 text-brand-gold" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 text-lg font-semibold text-brand-navy">
          From €{pkg.basePriceEUR.toLocaleString()} per person
        </p>
      </div>
    </div>
  );
}
