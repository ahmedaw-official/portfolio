interface BrandIconProps {
  className?: string;
  size?: number;
}

// Authentic brand SVG icons rendered in original brand colors.

export function PythonIcon({ className = '', size = 16 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="py-a" x1="12" y1="2" x2="12" y2="12" gradientUnits="userSpaceOnUse">
          <stop stopColor="#387EB8" />
          <stop offset="1" stopColor="#366994" />
        </linearGradient>
        <linearGradient id="py-b" x1="12" y1="12" x2="12" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFE052" />
          <stop offset="1" stopColor="#FFC331" />
        </linearGradient>
      </defs>
      <path fill="url(#py-a)" d="M11.914 0c-.98 0-1.916.082-2.74.23C6.765.62 6.34 1.49 6.34 3.09v2.04h5.66v.68H6.34c-2.18 0-3.98 1.31-4.56 3.79-.67 2.78-.7 4.51 0 7.41.52 2.17 1.76 3.79 3.94 3.79h1.93v-2.27c0-2.45 2.12-4.61 4.67-4.61h4.65c2.08 0 3.81-1.72 3.81-3.81V3.09c0-2.03-1.71-3.56-3.81-3.9C17.11.06 15.3 0 11.914 0Z" transform="translate(2.6 2)" />
      <path fill="url(#py-b)" d="M11.914 24c.98 0 1.916-.082 2.74-.23 2.41-.39 2.834-1.26 2.834-2.86v-2.04H11.83v-.68h5.66c2.18 0 3.98-1.31 4.56-3.79.67-2.78.7-4.51 0-7.41-.52-2.17-1.76-3.79-3.94-3.79h-1.93v2.27c0 2.45-2.12 4.61-4.67 4.61H6.86c-2.08 0-3.81 1.72-3.81 3.81v6.02c0 2.03 1.71 3.56 3.81 3.9.38.06 2.19.12 5.586.12Z" transform="translate(2.6 2)" />
      <circle cx="9.6" cy="3.5" r="1" fill="#fff" opacity="0.8" />
      <circle cx="14.4" cy="20.5" r="1" fill="#fff" opacity="0.8" />
    </svg>
  );
}

export function FastAPIIcon({ className = '', size = 16 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M11.5 1.5 10 11l-7 9.5h7l1.5-9.5 7-9.5h-7Z" fill="#0596B5" />
      <path d="M11.5 1.5 13 11l7 9.5h-7L11.5 11l7-9.5h-7Z" fill="#009688" opacity="0.6" />
    </svg>
  );
}

export function PyTorchIcon({ className = '', size = 16 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2 7 7l5 5-5 5 5 5 5-5-5-5 5-5-5-5Z" fill="#EE4C2C" />
      <circle cx="12" cy="17" r="1.8" fill="#fff" opacity="0.3" />
    </svg>
  );
}

export function LangGraphIcon({ className = '', size = 16 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="4" r="2.5" fill="#1C1C1C" stroke="#fff" strokeWidth="0.5" />
      <circle cx="5" cy="12" r="2.5" fill="#34D058" />
      <circle cx="19" cy="12" r="2.5" fill="#34D058" />
      <circle cx="12" cy="20" r="2.5" fill="#1C1C1C" stroke="#fff" strokeWidth="0.5" />
      <path d="M12 6.5v11M7 12h10M12 6.5 7 12M12 6.5 17 12M7 12l5 5.5M17 12l-5 5.5" stroke="#34D058" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

export function PostgreSQLIcon({ className = '', size = 16 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C7 2 4 5 4 9c0 2 1 4 2 5l-1 5s0 1 1 1 3-2 4-3c1 0 2 .3 2 .3s1-.3 2-.3c1 1 3 3 4 3s1-1 1-1l-1-5c1-1 2-3 2-5 0-4-3-7-8-7Z" fill="#336791" />
      <path d="M8 9c1 2 3 3 5 3" stroke="#fff" strokeWidth="0.6" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

export function DockerIcon({ className = '', size = 16 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 13h2v2H2v-2Zm3 0h2v2H5v-2Zm3 0h2v2H8v-2Zm0-3h2v2H8v-2Zm3 0h2v2h-2v-2Zm3 0h2v2h-2v-2Zm-3-3h2v2h-2V7Zm3 0h2v2h-2V7Z" fill="#2496ED" />
      <path d="M22 14c-.5-.4-2-.5-3-.3 0-.8-.4-1.5-1-2 .3-.3.4-.7.4-1.2 0-1.5-1.2-2.8-2.7-2.8-1 0-1.8.5-2.3 1.3.5.3.9.7 1.2 1.2.3.5.5 1 .5 1.6 0 .4-.1.8-.3 1.1.3.2.6.5.8.8H22Z" fill="#2496ED" opacity="0.7" />
      <path d="M14 14c0 3 3 5 7 4 1 0 2-1 2-3-2 1-4 1-5 0-1-1-1-2-1-2s-1 1-3 1Z" fill="#2496ED" />
    </svg>
  );
}

export function RedisIcon({ className = '', size = 16 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 4 2 8l10 4 10-4-10-4Z" fill="#A41E11" />
      <path d="M12 9 2 13l10 4 10-4-10-4Z" fill="#D82C20" />
      <path d="M12 14 2 18l10 4 10-4-10-4Z" fill="#A41E11" opacity="0.7" />
    </svg>
  );
}

export function LangChainIcon({ className = '', size = 16 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 5h6a3 3 0 0 1 3 3v1h-2V8a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h4v2H8a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z" fill="#1C1C1C" stroke="#34D058" strokeWidth="0.5" />
      <path d="M16 19h-6a3 3 0 0 1-3-3v-1h2v3a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-4v-2h4a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3Z" fill="#34D058" />
    </svg>
  );
}

export function QdrantIcon({ className = '', size = 16 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" fill="#DC382D" opacity="0.15" />
      <path d="M12 7 7 9.5v5L12 17l5-2.5v-5L12 7Z" fill="#DC382D" />
      <circle cx="12" cy="12" r="2" fill="#fff" opacity="0.3" />
    </svg>
  );
}

export function RestApiIcon({ className = '', size = 16 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="6" cy="12" r="3" fill="#F59E0B" />
      <circle cx="18" cy="6" r="3" fill="#3B82F6" />
      <circle cx="18" cy="18" r="3" fill="#10B981" />
      <path d="M8 11 16 7M8 13l10 5" stroke="#9CA3AF" strokeWidth="1.2" />
    </svg>
  );
}

export function GitIcon({ className = '', size = 16 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M23.5 11l-10-10c-.6-.6-1.6-.6-2.2 0L9 3.3l2.5 2.5c.7-.2 1.4 0 1.9.5.5.5.7 1.2.5 1.9l2.4 2.4c.7-.2 1.4 0 1.9.5.7.7.7 1.8 0 2.5-.7.7-1.8.7-2.5 0-.5-.5-.7-1.3-.4-2L13.1 9.3v6.3c.2.1.3.2.5.3.7.7.7 1.8 0 2.5-.7.7-1.8.7-2.5 0-.7-.7-.7-1.8 0-2.5.2-.2.4-.3.6-.4V9.2c-.2-.1-.4-.2-.6-.4-.5-.5-.7-1.3-.4-2L8.7 4.6 1 12.3c-.6.6-.6 1.6 0 2.2l10 10c.6.6 1.6.6 2.2 0l10.3-10.3c.6-.6.6-1.6 0-2.2Z" fill="#F05033" />
    </svg>
  );
}

export function NextJsIcon({ className = '', size = 16 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="11" fill="#fff" />
      <path d="M12 2a10 10 0 0 0-10 10 10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2Z" fill="#fff" />
      <path d="M8 7v10h1.5V10l6 7H17V7h-1.5v7L9.5 7H8Z" fill="#111" />
    </svg>
  );
}

export function TailwindIcon({ className = '', size = 16 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.7.2 1.3.7 1.9 1.4.9.9 2 2 4.1 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.7-.2-1.3-.7-1.9-1.4-.9-1-2-2-4.1-2ZM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.7.2 1.3.7 1.9 1.4.9.9 2 2 4.1 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.7-.2-1.3-.7-1.9-1.4-.9-1-2-2-4.1-2Z" fill="#06B6D4" />
    </svg>
  );
}

export function GcpIcon({ className = '', size = 16 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2 8 4v4c2-1 5-1 7 1l1 1-2 2h-3v2.5L12 18l1-1.5V14h3l2-2c1-1 1-3 0-4l-2-2-4-4Z" fill="#EA4335" />
      <path d="M12 18c-3 0-6-2-6-6 0-2 1-4 3-5L7 5C4 6 2 9 2 12c0 5 4 10 10 10l3-3c-1 0-2 .5-3 .5Z" fill="#4285F4" />
      <path d="M16 8c1 1 1.5 2.5 1.5 4 0 3-2.5 5.5-5.5 5.5L9 20c1 .5 2 .5 3 .5 5 0 9-4 9-9 0-3-2-6-5-7l-1 2Z" fill="#FBBC04" />
    </svg>
  );
}

const BRAND_ICONS: Record<string, (props: BrandIconProps) => JSX.Element> = {
  Python: PythonIcon,
  FastAPI: FastAPIIcon,
  PyTorch: PyTorchIcon,
  LangGraph: LangGraphIcon,
  PostgreSQL: PostgreSQLIcon,
  Docker: DockerIcon,
  Redis: RedisIcon,
  LangChain: LangChainIcon,
  Qdrant: QdrantIcon,
  'REST APIs': RestApiIcon,
  Git: GitIcon,
  'Next.js': NextJsIcon,
  TailWind: TailwindIcon,
  GCP: GcpIcon,
};

export function BrandIcon({ name, size = 16 }: { name: string; size?: number }) {
  const Icon = BRAND_ICONS[name];
  if (!Icon) return null;
  return <Icon size={size} />;
}
