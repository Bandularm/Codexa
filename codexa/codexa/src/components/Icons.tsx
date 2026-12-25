const I = ({ d, w = 18 }: { d: string; w?: number }) => <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
export const Tick = () => <I d="M5 12.5l4.5 4.5L19 7.5" />;
export const Cross = () => <I d="M7 7l10 10M17 7L7 17" />;
export const Arrow = () => <I d="M5 12h14M13 6l6 6-6 6" />;
export const Menu = () => <I d="M4 7h16M4 12h16M4 17h16" w={24} />;
export const Close = () => <I d="M6 6l12 12M18 6L6 18" w={24} />;
export const Lock = () => <I d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z" />;
export const Play = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M3 1.8v10.4c0 .5.5.8 1 .5l8-5.2c.4-.2.4-.8 0-1L4 1.300c-.500-.300-1 0-1 .500z" /></svg>;
/** The mark is an X made of two code brackets, > and <, meeting. */
export const Mark = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 6l9 10-9 10" stroke="var(--coral)" /><path d="M27 6l-9 10 9 10" stroke="var(--sand)" />
  </svg>
);
