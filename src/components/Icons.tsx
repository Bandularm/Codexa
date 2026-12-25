const I = ({ d, w = 18 }: { d: string; w?: number }) => <svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
export const Tick = () => <I d="M5 12.5l4.5 4.5L19 7.5" />;
export const Cross = () => <I d="M7 7l10 10M17 7L7 17" />;
export const Arrow = () => <I d="M5 12h14M13 6l6 6-6 6" />;
export const Menu = () => <I d="M4 7h16M4 12h16M4 17h16" w={24} />;
export const Close = () => <I d="M6 6l12 12M18 6L6 18" w={24} />;
export const Lock = () => <I d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z" />;
export const Play = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M3 1.8v10.4c0 .5.5.8 1 .5l8-5.2c.4-.2.4-.8 0-1L4 1.300c-.500-.300-1 0-1 .500z" /></svg>;
/** The CODEXA symbol: a folded ribbon C around </>. Same artwork as public/codexa-icon.svg. */
export const Mark = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="365 222 560 560" aria-hidden="true">
    <defs>
    <linearGradient id="cx-top" gradientUnits="userSpaceOnUse" x1="760" y1="260" x2="402" y2="500"><stop offset="0" stopColor="#5fd4ff"/><stop offset=".4" stopColor="#14b8ff"/><stop offset="1" stopColor="#0a6cff"/></linearGradient>
    <linearGradient id="cx-tip1" gradientUnits="userSpaceOnUse" x1="670" y1="370" x2="860" y2="390"><stop offset="0" stopColor="#2a10cf"/><stop offset="1" stopColor="#b23bff"/></linearGradient>
    <linearGradient id="cx-in" gradientUnits="userSpaceOnUse" x1="470" y1="460" x2="536" y2="580"><stop offset="0" stopColor="#0a3fdc"/><stop offset="1" stopColor="#12b4ff"/></linearGradient>
    <linearGradient id="cx-low" gradientUnits="userSpaceOnUse" x1="410" y1="540" x2="740" y2="740"><stop offset="0" stopColor="#0a84ff"/><stop offset=".55" stopColor="#0c3cf0"/><stop offset="1" stopColor="#6a26ea"/></linearGradient>
    <linearGradient id="cx-tip2" gradientUnits="userSpaceOnUse" x1="670" y1="650" x2="870" y2="630"><stop offset="0" stopColor="#1d3df0"/><stop offset="1" stopColor="#a43af5"/></linearGradient>
    </defs>
  <g>
    <path fill="url(#cx-in)" d="M438 494 536 436V582Q452 540 438 494Z"/>
    <path fill="url(#cx-tip1)" d="M822 322 888 367 768 440Q758 446 748 440L642 377 708 338Q762 302 822 322Z"/>
    <path fill="url(#cx-tip2)" d="M642 640 755 575Q765 568 775 575L888 640 800 692Q750 706 700 675Z"/>
    <path fill="url(#cx-top)" d="M402 412Q402 380 430 364L640 246Q670 230 700 246L822 322Q762 302 708 338L440 492Q404 514 402 552Z"/>
    <path fill="url(#cx-low)" d="M402 552Q404 514 440 492Q450 540 538 582L700 675Q750 706 800 692L690 756Q660 773 628 756L430 642Q402 626 402 596Z"/>
    <path fill="none" stroke="#5cc4ff" strokeWidth="2" strokeOpacity=".8" d="M538 582 700 675Q750 706 800 692"/>
  </g>
  <path fill="#fff" d="M639 472 590 503V521L639 555V532L612 512 639 494ZM688 458H705L669 571H652ZM715 472 764 503V521L715 555V532L741 512 715 494Z"/>
  </svg>
);
/** The CODEXA name, drawn as shapes so it needs no font. */
export const Wordmark = ({ width = 124 }: { width?: number }) => (
  <svg width={width} height={Math.round(width * 0.14)} viewBox="145 795 967 136" role="img" aria-label="CODEXA">
    <path fill="currentColor" fillRule="evenodd" d="M295 797 280 828H213Q179 828 179 863T213 898H295L279 929H213Q147 929 147 863T213 797Z M369 797H402Q468 797 468 863T402 929H369Q303 929 303 863T369 797ZM369 828Q335 828 335 863T369 898H402Q436 898 436 863T402 828Z M490 797H568Q632 797 632 863T568 929H490ZM522 828V898H566Q600 898 600 863T566 828Z M653 797H774V826H685V849H771V874H685V899H776V929H653Z M793 797H834L867 837 900 797H940L888 861 943 929H902L867 886 833 929H792L846 861Z M945 929 1000 815Q1010 796 1027 796T1054 815L1110 929H1075L1027 832 980 929Z" />
    <path fill="#0a84ff" d="M1018 890H1037L1055 928H998Z" />
  </svg>
);
/** The light waves from the corners of the logo artwork. */
export const Waves = ({ side }: { side: "a" | "b" }) => (
  <svg className={`waves ${side}`} viewBox={side === "a" ? "0 0 562 446" : "590 940 664 314"} aria-hidden="true">
    <defs>
      <linearGradient id="cx-f1" x1=".25" y1=".1" x2=".75" y2=".75"><stop offset="0" stopColor="#0c0638" /><stop offset=".55" stopColor="#140f78" /><stop offset="1" stopColor="#0b5cf0" /></linearGradient>
      <linearGradient id="cx-f2" x1="1" y1="1" x2=".4" y2=".3"><stop offset="0" stopColor="#050a3a" /><stop offset=".5" stopColor="#08208c" /><stop offset="1" stopColor="#0b6cff" /></linearGradient>
      <linearGradient id="cx-w" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#8a2be8" /><stop offset=".6" stopColor="#0b7bff" /><stop offset="1" stopColor="#19c2ff" /></linearGradient>
    </defs>
    {side === "a"
      ? <><path fill="#0b3fb8" fillOpacity=".3" d="M0 0H562Q470 130 290 148Q160 170 90 310 40 400 0 446Z" /><path fill="url(#cx-f1)" d="M0 0H465Q390 110 270 148 90 185 0 266Z" /><path fill="none" stroke="url(#cx-w)" strokeWidth="4" d="M465 0Q390 110 270 148 90 185 0 266" /></>
      : <><path fill="#0b3fb8" fillOpacity=".3" d="M1254 940Q1190 1090 1040 1108 760 1110 590 1254H1254Z" /><path fill="url(#cx-f2)" d="M1254 940Q1200 1070 1080 1118 890 1165 797 1254H1254Z" /><path fill="none" stroke="url(#cx-w)" strokeWidth="4" d="M1254 940Q1200 1070 1080 1118 890 1165 797 1254" /></>}
  </svg>
);
