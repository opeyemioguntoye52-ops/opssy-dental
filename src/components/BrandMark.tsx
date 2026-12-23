interface BrandMarkProps {
  inverted?: boolean;
  className?: string;
}

export function BrandMark({ inverted = false, className = '' }: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="9"
          fill={inverted ? 'rgba(255,255,255,0.12)' : '#E8F1FD'}
        />
        <path
          d="M11.6 9.5C9.8 9.5 8.5 11.1 8.5 13.2C8.5 15.8 9.6 17.6 10.2 20.5C10.6 22.3 11.2 23.8 12.4 23.8C13.5 23.8 13.8 21.8 14.3 20.1C14.7 18.8 15.1 18.2 16 18.2C16.9 18.2 17.3 18.8 17.7 20.1C18.2 21.8 18.5 23.8 19.6 23.8C20.8 23.8 21.4 22.3 21.8 20.5C22.4 17.6 23.5 15.8 23.5 13.2C23.5 11.1 22.2 9.5 20.4 9.5C18.9 9.5 17.9 10.4 16 10.4C14.1 10.4 13.1 9.5 11.6 9.5Z"
          stroke={inverted ? '#FFFFFF' : '#1463E0'}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`text-[17px] font-bold tracking-[-0.025em] leading-none ${
          inverted ? 'text-white' : 'text-[#08244D]'
        }`}
      >
        opssy <span className={inverted ? 'font-medium text-[#9EC1F8]' : 'font-medium text-[#1463E0]'}>dental &amp; skins</span>
      </span>
    </span>
  );
}
