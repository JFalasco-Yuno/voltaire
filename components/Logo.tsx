type LogoVariant = 'default' | 'white';
type LogoSize = 'sm' | 'md' | 'lg';

interface LogoProps {
  variant?: LogoVariant;
  size?: LogoSize;
}

const sizeClasses: Record<LogoSize, string> = {
  sm: 'h-8',
  md: 'h-10',
  lg: 'h-14',
};

export default function Logo({ variant = 'default', size = 'md' }: LogoProps) {
  const isWhite = variant === 'white';

  const iconColor = isWhite ? '#FFFFFF' : '#C9A84C';
  const voltaireColor = isWhite ? '#FFFFFF' : '#1B2A4A';
  const travelColor = isWhite ? '#FFFFFF' : '#4A5568';

  return (
    <svg
      viewBox="0 0 220 56"
      xmlns="http://www.w3.org/2000/svg"
      className={`${sizeClasses[size]} w-auto`}
      role="img"
      aria-label="Voltaire Travel logo"
    >
      <path
        d="M10.5 35.1L28 29.2L45.1 11.5C46.1 10.5 47.9 10.5 48.9 11.5C49.8 12.5 49.8 14.1 48.9 15L36.2 31L42.1 43.8C42.7 45.1 41.9 46.6 40.4 46.7C39.6 46.8 38.8 46.4 38.4 45.7L30.9 35.1L16.9 39.2L12.5 45.4C12 46.1 11.1 46.3 10.3 45.9C9.2 45.3 8.8 43.9 9.5 42.9L12.8 36.2L10.5 35.1Z"
        fill={iconColor}
      />
      <text
        x="62"
        y="27"
        fill={voltaireColor}
        fontFamily="Cormorant Garamond, Times New Roman, serif"
        fontSize="22"
        fontWeight="700"
        letterSpacing="1.1"
      >
        VOLTAIRE
      </text>
      <text
        x="62.5"
        y="42"
        fill={travelColor}
        fontFamily="Inter, Arial, sans-serif"
        fontSize="8"
        fontWeight="500"
        letterSpacing="3"
      >
        TRAVEL
      </text>
    </svg>
  );
}
