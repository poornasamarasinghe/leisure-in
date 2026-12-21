import React from 'react';

type FlagSpec =
  | { type: 'h2'; colors: [string, string]; dot?: string }
  | { type: 'h3'; colors: [string, string, string]; badge?: string; bar?: string }
  | { type: 'v3'; colors: [string, string, string]; badge?: string }
  | { type: 'v2'; colors: [string, string]; emblem?: string }
  | { type: 'nordic'; bg: string; cross: string; inner?: string }
  | { type: 'tri'; top: string; mid?: string; bot: string; tri: string; star?: string }
  | { type: 'canton'; bg: string; canton: string; star?: string; stripe?: string };

const SIMPLE_FLAGS: Record<string, FlagSpec> = {
  // Horizontal tricolors & bicolors
  de: { type: 'h3', colors: ['#111111', '#DD0000', '#FFCE00'] },
  nl: { type: 'h3', colors: ['#AE1C28', '#FFFFFF', '#21468B'] },
  ru: { type: 'h3', colors: ['#FFFFFF', '#0039A6', '#D52B1E'] },
  es: { type: 'h3', colors: ['#AA151B', '#F1BF00', '#AA151B'], badge: '#AA151B' },
  hu: { type: 'h3', colors: ['#CD2A3E', '#FFFFFF', '#436F4D'] },
  bg: { type: 'h3', colors: ['#FFFFFF', '#00966E', '#D62612'] },
  ee: { type: 'h3', colors: ['#0072CE', '#111111', '#FFFFFF'] },
  lt: { type: 'h3', colors: ['#FDB913', '#006A44', '#C1272D'] },
  lu: { type: 'h3', colors: ['#EA141D', '#FFFFFF', '#00A1DE'] },
  am: { type: 'h3', colors: ['#D90012', '#0033A0', '#F2A800'] },
  az: { type: 'h3', colors: ['#00B5E2', '#EF3340', '#509E2F'], badge: '#FFFFFF' },
  bo: { type: 'h3', colors: ['#D52B1E', '#F9E300', '#007934'] },
  et: { type: 'h3', colors: ['#078930', '#FCDD09', '#DA121A'], badge: '#0F47AF' },
  gh: { type: 'h3', colors: ['#CF0921', '#FCD20F', '#006B3F'], badge: '#111111' },
  hr: { type: 'h3', colors: ['#FF0000', '#FFFFFF', '#171796'], badge: '#C8102E' },
  ir: { type: 'h3', colors: ['#239F40', '#FFFFFF', '#DA0000'], badge: '#DA0000' },
  iq: { type: 'h3', colors: ['#CE1126', '#FFFFFF', '#111111'], badge: '#007A3D' },
  ke: { type: 'h3', colors: ['#111111', '#BB0000', '#006600'], badge: '#FFFFFF' },
  la: { type: 'h3', colors: ['#CE1126', '#002868', '#CE1126'], badge: '#FFFFFF' },
  ls: { type: 'h3', colors: ['#00209F', '#FFFFFF', '#009543'], badge: '#111111' },
  lv: { type: 'h3', colors: ['#9E3039', '#FFFFFF', '#9E3039'] },
  mm: { type: 'h3', colors: ['#FECB00', '#34B233', '#EA2839'], badge: '#FFFFFF' },
  mw: { type: 'h3', colors: ['#111111', '#CE1126', '#339E35'], badge: '#CE1126' },
  py: { type: 'h3', colors: ['#D52B1E', '#FFFFFF', '#0038A8'], badge: '#FCD116' },
  rs: { type: 'h3', colors: ['#C6363C', '#0C4076', '#FFFFFF'], badge: '#E6B800' },
  si: { type: 'h3', colors: ['#FFFFFF', '#005DA4', '#ED1C24'], badge: '#FFCE00' },
  sk: { type: 'h3', colors: ['#FFFFFF', '#0B4EA2', '#EE1C25'], badge: '#EE1C25' },
  sl: { type: 'h3', colors: ['#1EB53A', '#FFFFFF', '#0072C6'] },
  tj: { type: 'h3', colors: ['#CC0000', '#FFFFFF', '#006600'], badge: '#F8C300' },
  ug: { type: 'h3', colors: ['#111111', '#FCDC04', '#D90000'], badge: '#FFFFFF' },
  uz: { type: 'h3', colors: ['#0099B5', '#FFFFFF', '#1EB53A'] },
  af: { type: 'h3', colors: ['#111111', '#FFFFFF', '#007A36'] },
  rw: { type: 'h3', colors: ['#00A1DE', '#FAD201', '#20603D'] },
  zw: { type: 'h3', colors: ['#319208', '#FFD200', '#DE2010'], badge: '#FFFFFF' },
  by: { type: 'h2', colors: ['#C8313E', '#4AA657'] },
  ht: { type: 'h2', colors: ['#00209F', '#D21034'], dot: '#FFFFFF' },
  id: { type: 'h2', colors: ['#CE1126', '#FFFFFF'] },
  pl: { type: 'h2', colors: ['#FFFFFF', '#DC143C'] },
  ua: { type: 'h2', colors: ['#0057B7', '#FFD700'] },

  // Vertical tricolors & bicolors
  fr: { type: 'v3', colors: ['#002395', '#FFFFFF', '#ED2939'] },
  it: { type: 'v3', colors: ['#009246', '#FFFFFF', '#CE2B37'] },
  ie: { type: 'v3', colors: ['#169B62', '#FFFFFF', '#FF883E'] },
  ro: { type: 'v3', colors: ['#002B7F', '#FCD116', '#CE1126'] },
  ad: { type: 'v3', colors: ['#0018A8', '#FEDF00', '#D52B1E'], badge: '#A46A28' },
  ml: { type: 'v3', colors: ['#14B53A', '#FCD116', '#CE1126'] },
  ng: { type: 'v3', colors: ['#008751', '#FFFFFF', '#008751'] },
  pe: { type: 'v3', colors: ['#D91023', '#FFFFFF', '#D91023'] },
  mx: { type: 'v3', colors: ['#006847', '#FFFFFF', '#CE1126'], badge: '#7C4B1D' },
  pt: { type: 'v2', colors: ['#006600', '#FF0000'], emblem: '#FFCC00' },
  va: { type: 'v2', colors: ['#FFE000', '#FFFFFF'], emblem: '#B59410' },
  mt: { type: 'v2', colors: ['#FFFFFF', '#CF142B'], emblem: '#9CA3AF' },
  bt: { type: 'v2', colors: ['#FFCD00', '#FF4E12'], emblem: '#FFFFFF' },

  // Nordic crosses
  dk: { type: 'nordic', bg: '#C60C30', cross: '#FFFFFF' },
  fi: { type: 'nordic', bg: '#FFFFFF', cross: '#003580' },
  se: { type: 'nordic', bg: '#006AA7', cross: '#FECC00' },
  no: { type: 'nordic', bg: '#BA0C2F', cross: '#FFFFFF', inner: '#00205B' },
  is: { type: 'nordic', bg: '#02529C', cross: '#FFFFFF', inner: '#DC1E35' },
  fo: { type: 'nordic', bg: '#FFFFFF', cross: '#005EB8', inner: '#ED2939' },

  // Left-triangle & vertical-bar flags
  ae: { type: 'tri', top: '#00732F', mid: '#FFFFFF', bot: '#000000', tri: '#FF0000' },
  cz: { type: 'tri', top: '#FFFFFF', bot: '#D7141A', tri: '#11457E' },
  er: { type: 'tri', top: '#12AD2B', bot: '#4189DD', tri: '#EA0437', star: '#FFC726' },
  ph: { type: 'tri', top: '#0038A8', bot: '#CE1126', tri: '#FFFFFF', star: '#FCD116' },
  ss: { type: 'tri', top: '#111111', mid: '#DA121A', bot: '#078930', tri: '#0F47AF', star: '#FCDD09' },
  vu: { type: 'tri', top: '#D21034', bot: '#009543', tri: '#111111', star: '#FDCE12' },
  bj: { type: 'tri', top: '#FCD116', bot: '#E8112D', tri: '#008751' },
  mg: { type: 'tri', top: '#FC3D32', bot: '#007E3A', tri: '#FFFFFF' },

  // Cantons & special regional patterns
  ws: { type: 'canton', bg: '#CE1126', canton: '#002B7F', star: '#FFFFFF' },
  tw: { type: 'canton', bg: '#FE0000', canton: '#000095', star: '#FFFFFF' },
  my: { type: 'canton', bg: '#CC0001', canton: '#010066', star: '#FFCC00', stripe: '#FFFFFF' },
  us: { type: 'canton', bg: '#B22234', canton: '#3C3B6E', star: '#FFFFFF', stripe: '#FFFFFF' },
  gr: { type: 'canton', bg: '#0D5EAF', canton: '#0D5EAF', star: '#FFFFFF', stripe: '#FFFFFF' },
  fm: { type: 'canton', bg: '#75B2DD', canton: '#75B2DD', star: '#FFFFFF' },
};

/**
 * CountryFlag — lightweight vector SVG country flags mapped to ISO 3166-1 codes.
 * Renders uniformly across Windows, macOS, and mobile browsers without font dependencies.
 */
export default function CountryFlag({ countryCode }: { countryCode: string }) {
  const code = countryCode.toLowerCase();

  // Bespoke flagship SVG flags
  if (code === 'gb') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill="#012169" />
        <path d="M0 0l24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
        <path d="M0 0l24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.4" />
        <path d="M12 0v16M0 8h24" stroke="#FFFFFF" strokeWidth="4.8" />
        <path d="M12 0v16M0 8h24" stroke="#C8102E" strokeWidth="2.8" />
      </svg>
    );
  }
  if (code === 'lk') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill="#FFBE29" />
        <rect width="3" height="13" x="1.5" y="1.5" fill="#00534E" />
        <rect width="3" height="13" x="4.5" y="1.5" fill="#EB7400" />
        <rect width="13.5" height="13" x="9" y="1.5" fill="#8D153A" />
        <circle cx="15.8" cy="8" r="2.6" fill="#FFBE29" />
      </svg>
    );
  }
  if (code === 'in') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="5.33" y="0" fill="#FF9933" />
        <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
        <rect width="24" height="5.33" y="10.67" fill="#138808" />
        <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.9" />
        <circle cx="12" cy="8" r="0.5" fill="#000080" />
      </svg>
    );
  }
  if (code === 'cn') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill="#DE2910" />
        <polygon points="5,2.2 5.7,4.2 7.8,4.2 6.1,5.4 6.7,7.4 5,6.2 3.3,7.4 3.9,5.4 2.2,4.2 4.3,4.2" fill="#FFDE00" />
        <circle cx="9.8" cy="2.6" r="0.7" fill="#FFDE00" />
        <circle cx="11.1" cy="4.4" r="0.7" fill="#FFDE00" />
        <circle cx="11.1" cy="6.6" r="0.7" fill="#FFDE00" />
        <circle cx="9.6" cy="8.2" r="0.7" fill="#FFDE00" />
      </svg>
    );
  }
  if (code === 'jp') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill="#FFFFFF" />
        <circle cx="12" cy="8" r="4.5" fill="#BC002D" />
      </svg>
    );
  }
  if (code === 'kr') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill="#FFFFFF" />
        <circle cx="12" cy="8" r="4" fill="#CD2E3A" />
        <path d="M8 8a4 4 0 0 0 8 0Z" fill="#0047A0" />
        <path d="M4 3l2 2M18 3l2 2M4 13l2-2M18 13l2-2" stroke="#111111" strokeWidth="1.2" />
      </svg>
    );
  }
  if (code === 'tr') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill="#E30A17" />
        <circle cx="10" cy="8" r="3.8" fill="#FFFFFF" />
        <circle cx="11.2" cy="8" r="3" fill="#E30A17" />
        <circle cx="14.8" cy="8" r="1.2" fill="#FFFFFF" />
      </svg>
    );
  }
  if (code === 'il') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill="#FFFFFF" />
        <rect width="24" height="2.4" y="2" fill="#0038B8" />
        <rect width="24" height="2.4" y="11.6" fill="#0038B8" />
        <polygon points="12,4.8 14.5,9.6 9.5,9.6" fill="none" stroke="#0038B8" strokeWidth="0.9" />
        <polygon points="12,11.2 14.5,6.4 9.5,6.4" fill="none" stroke="#0038B8" strokeWidth="0.9" />
      </svg>
    );
  }
  if (code === 'pk' || code === 'dz') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="6" height="16" fill="#FFFFFF" />
        <rect width="18" height="16" x="6" fill="#01411C" />
        <circle cx="15" cy="8" r="3.8" fill="#FFFFFF" />
        <circle cx="16.2" cy="7.2" r="3.1" fill="#01411C" />
      </svg>
    );
  }
  if (code === 'bd') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill="#006A4E" />
        <circle cx="11" cy="8" r="4.4" fill="#F42A41" />
      </svg>
    );
  }
  if (code === 'vn') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill="#DA251D" />
        <polygon points="12,3.5 13.3,7 17,7 14,9.2 15.1,12.8 12,10.6 8.9,12.8 10,9.2 7,7 10.7,7" fill="#FFFF00" />
      </svg>
    );
  }
  if (code === 'th') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill="#A51931" />
        <rect width="24" height="10.6" y="2.7" fill="#F4F5F8" />
        <rect width="24" height="5.4" y="5.3" fill="#2D2A4A" />
      </svg>
    );
  }
  if (code === 'za') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="8" y="0" fill="#E03C31" />
        <rect width="24" height="8" y="8" fill="#001489" />
        <path d="M0 0l10 8-10 8Z" fill="#111111" stroke="#FFB81C" strokeWidth="1.2" />
        <path d="M0 2l11 6-11 6M11 8h13" stroke="#007749" strokeWidth="3.2" fill="none" />
      </svg>
    );
  }
  if (code === 'ge') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill="#FFFFFF" />
        <path d="M12 0v16M0 8h24" stroke="#FF0000" strokeWidth="3" />
        <circle cx="5.5" cy="3.5" r="1.1" fill="#FF0000" />
        <circle cx="18.5" cy="3.5" r="1.1" fill="#FF0000" />
        <circle cx="5.5" cy="12.5" r="1.1" fill="#FF0000" />
        <circle cx="18.5" cy="12.5" r="1.1" fill="#FF0000" />
      </svg>
    );
  }
  if (code === 'np') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill="#EFF8F1" />
        <polygon points="4,1 16,8 8,8 16,15 4,15" fill="#DC143C" stroke="#003893" strokeWidth="1.2" />
        <circle cx="7.5" cy="12" r="1.2" fill="#FFFFFF" />
      </svg>
    );
  }
  if (code === 'nz' || code === 'fj') {
    const bg = code === 'fj' ? '#68BFE5' : '#00247D';
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill={bg} />
        <rect width="11" height="8" fill="#012169" />
        <path d="M0 0l11 8M11 0L0 8" stroke="#FFFFFF" strokeWidth="1.5" />
        <path d="M5.5 0v8M0 4h11" stroke="#C8102E" strokeWidth="1.6" />
        <circle cx="18" cy="4.5" r="0.9" fill="#FFFFFF" />
        <circle cx="20.5" cy="8" r="0.9" fill="#FFFFFF" />
        <circle cx="18" cy="11.5" r="0.9" fill="#FFFFFF" />
      </svg>
    );
  }
  if (code === 'kh') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill="#032EA1" />
        <rect width="24" height="8" y="4" fill="#E00025" />
        <path d="M8 10h8l-1-3h-6Z" fill="#FFFFFF" />
      </svg>
    );
  }
  if (code === 'hk') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill="#DE2910" />
        <circle cx="12" cy="8" r="3.4" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="2 1" />
      </svg>
    );
  }
  if (code === 'gl') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="8" y="0" fill="#FFFFFF" />
        <rect width="24" height="8" y="8" fill="#D00C33" />
        <path d="M5 8a4.2 4.2 0 0 1 8.4 0Z" fill="#D00C33" />
        <path d="M5 8a4.2 4.2 0 0 0 8.4 0Z" fill="#FFFFFF" />
      </svg>
    );
  }
  if (code === 'mk') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill="#D20000" />
        <path d="M0 0l24 16M24 0L0 16M12 0v16M0 8h24" stroke="#FFE600" strokeWidth="1.8" />
        <circle cx="12" cy="8" r="2.8" fill="#FFE600" stroke="#D20000" strokeWidth="0.9" />
      </svg>
    );
  }
  if (code === 'mv') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill="#D21034" />
        <rect width="16" height="9" x="4" y="3.5" fill="#007E3A" />
        <circle cx="12.5" cy="8" r="2.5" fill="#FFFFFF" />
        <circle cx="13.5" cy="8" r="2" fill="#007E3A" />
      </svg>
    );
  }
  if (code === 'zm') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill="#198A00" />
        <rect width="2.5" height="9" x="15.5" y="6.5" fill="#DE2010" />
        <rect width="2.5" height="9" x="18" y="6.5" fill="#111111" />
        <rect width="2.5" height="9" x="20.5" y="6.5" fill="#EF7D00" />
        <ellipse cx="19.2" cy="4" rx="2.5" ry="1.3" fill="#EF7D00" />
      </svg>
    );
  }
  if (code === 'al' || code === 'kg' || code === 'so' || code === 'tm' || code === 'kz' || code === 'mn' || code === 'cd' || code === 'ba' || code === 'gu' || code === 'un') {
    const map: Record<string, { bg: string; fg: string; strip?: string }> = {
      al: { bg: '#E41E20', fg: '#111111' },
      kg: { bg: '#E8112D', fg: '#FFEF00' },
      so: { bg: '#4189DD', fg: '#FFFFFF' },
      tm: { bg: '#00843D', fg: '#FFFFFF', strip: '#D22630' },
      kz: { bg: '#00AFCA', fg: '#FEC50C' },
      mn: { bg: '#C4272F', fg: '#F9CF02', strip: '#015197' },
      cd: { bg: '#007FFF', fg: '#F7D618', strip: '#CE1021' },
      ba: { bg: '#002395', fg: '#FECB00' },
      gu: { bg: '#002395', fg: '#87CEFA', strip: '#D21034' },
      un: { bg: '#009E60', fg: '#FFFFFF' },
    };
    const item = map[code];
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
        <rect width="24" height="16" fill={item.bg} />
        {item.strip && <rect width="6" height="16" x="0" fill={item.strip} />}
        <circle cx="12" cy="8" r="2.8" fill={item.fg} />
      </svg>
    );
  }

  const spec = SIMPLE_FLAGS[code];
  if (spec) {
    if (spec.type === 'h2') {
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
          <rect width="24" height="8" y="0" fill={spec.colors[0]} />
          <rect width="24" height="8" y="8" fill={spec.colors[1]} />
          {spec.dot && <rect width="4" height="4" x="10" y="6" fill={spec.dot} />}
        </svg>
      );
    }
    if (spec.type === 'h3') {
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
          <rect width="24" height="5.33" y="0" fill={spec.colors[0]} />
          <rect width="24" height="5.34" y="5.33" fill={spec.colors[1]} />
          <rect width="24" height="5.33" y="10.67" fill={spec.colors[2]} />
          {spec.badge && <circle cx="12" cy="8" r="1.7" fill={spec.badge} />}
        </svg>
      );
    }
    if (spec.type === 'v3') {
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
          <rect width="8" height="16" x="0" fill={spec.colors[0]} />
          <rect width="8" height="16" x="8" fill={spec.colors[1]} />
          <rect width="8" height="16" x="16" fill={spec.colors[2]} />
          {spec.badge && <circle cx="12" cy="8" r="1.7" fill={spec.badge} />}
        </svg>
      );
    }
    if (spec.type === 'v2') {
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
          <rect width="9" height="16" x="0" fill={spec.colors[0]} />
          <rect width="15" height="16" x="9" fill={spec.colors[1]} />
          {spec.emblem && <circle cx="9" cy="8" r="2.2" fill={spec.emblem} />}
        </svg>
      );
    }
    if (spec.type === 'nordic') {
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
          <rect width="24" height="16" fill={spec.bg} />
          <path d="M8 0v16M0 8h24" stroke={spec.cross} strokeWidth="3.5" />
          {spec.inner && <path d="M8 0v16M0 8h24" stroke={spec.inner} strokeWidth="1.6" />}
        </svg>
      );
    }
    if (spec.type === 'tri') {
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
          <rect width="24" height={spec.mid ? 5.33 : 8} y="0" fill={spec.top} />
          {spec.mid && <rect width="24" height="5.34" y="5.33" fill={spec.mid} />}
          <rect width="24" height={spec.mid ? 5.33 : 8} y={spec.mid ? 10.67 : 8} fill={spec.bot} />
          <polygon points="0,0 10,8 0,16" fill={spec.tri} />
          {spec.star && <circle cx="3.8" cy="8" r="1.4" fill={spec.star} />}
        </svg>
      );
    }
    if (spec.type === 'canton') {
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
          <rect width="24" height="16" fill={spec.bg} />
          {spec.stripe && (
            <>
              <rect width="24" height="2.2" y="2.6" fill={spec.stripe} />
              <rect width="24" height="2.2" y="7" fill={spec.stripe} />
              <rect width="24" height="2.2" y="11.4" fill={spec.stripe} />
            </>
          )}
          <rect width="11" height="8.5" fill={spec.canton} />
          {spec.star && <circle cx="5.5" cy="4.2" r="1.6" fill={spec.star} />}
        </svg>
      );
    }
  }

  // Defensive fallback (should never trigger for mapped country codes)
  return (
    <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/15">
      <rect width="24" height="16" fill="#0B7A35" />
      <circle cx="12" cy="8" r="4" fill="#FECE04" />
    </svg>
  );
}
