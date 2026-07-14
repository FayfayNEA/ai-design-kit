import { useState, createContext, useContext } from 'react';
import { TOKENS, LIGHT, DARK, NAMED_PALETTES, resolveColor } from './tokens.js';

const ff = TOKENS.fontFamily;
const PaletteCtx = createContext(LIGHT);
const AccentCtx = createContext(LIGHT.accent);
const RadiusCtx = createContext(TOKENS.radiusPresets.soft);
const usePalette = () => useContext(PaletteCtx);
const useAccent = () => useContext(AccentCtx);
const useRadius = () => useContext(RadiusCtx);

// ─── Icons: a small closed SVG set matching components.schema.json's iconName enum ──
const ICON_PATHS = {
  home: <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
  search: <><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></>,
  settings: <circle cx="12" cy="12" r="3" />,
  user: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z" />,
  star: <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8l-6.2 3.3 1.2-6.9-5-4.9 6.9-1z" />,
  plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
  check: <path d="M20 6L9 17l-5-5" />,
  close: <><path d="M18 6L6 18" /><path d="M6 6l12 12" /></>,
  bell: <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />,
  message: <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.4 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 8.5-8.5h.5a8.5 8.5 0 0 1 8 8z" />,
  music: <><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></>,
  play: <path d="M5 3l14 9-14 9z" />,
  pause: <><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></>,
  camera: <><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></>,
  location: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>,
  mail: <><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" /><path d="M22 6l-10 7L2 6" /></>,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.4 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />,
  share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="M8.6 13.5l6.8 4" /><path d="M15.4 6.5l-6.8 4" /></>,
  edit: <><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z" /></>,
  trash: <><path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></>,
  calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
  clock: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>,
  grid: <><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></>,
  list: <><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></>,
  compass: <><circle cx="12" cy="12" r="10" /><path d="M16.2 7.8l-2.1 6.4-6.4 2.1 2.1-6.4z" /></>,
  bookmark: <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />,
  cart: <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" /></>,
  lock: <><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>,
  info: <><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></>,
  logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M16 17l5-5-5-5" /><path d="M21 12H9" /></>,
  filter: <path d="M22 3H2l8 9.5V19l4 2v-8.5z" />,
  download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="M7 10l5 5 5-5" /><path d="M12 15V3" /></>,
};

function Icon({ name, size = 20, color = 'currentColor' }) {
  const path = ICON_PATHS[name];
  if (!path) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      {path}
    </svg>
  );
}

// ─── Components — each one exists because it's in components.schema.json. No 1:1
// mapping to that schema would be a bug: the renderer's job is to make the contract
// literally true, not just aspirational. ─────────────────────────────────────────

function NavBarComp({ props }) {
  const C = usePalette();
  return (
    <div style={{
      height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '0 16px', background: C.background, borderBottom: `0.5px solid ${C.separator}`,
      position: 'relative', fontFamily: ff, flexShrink: 0,
    }}>
      <span style={{ fontWeight: 600, fontSize: 17, color: C.label }}>{props.title || ''}</span>
      {props.trailing && (
        <span style={{ position: 'absolute', right: 16, color: 'var(--accent)', fontSize: 15 }}>{props.trailing}</span>
      )}
    </div>
  );
}

function TabBarComp({ props }) {
  const C = usePalette();
  const accent = useAccent();
  const [active, setActive] = useState(0);
  return (
    <div style={{ height: 49, display: 'flex', background: C.background, borderTop: `0.5px solid ${C.separator}`, flexShrink: 0 }}>
      {(props.tabs || []).map((tab, i) => (
        <button key={i} onClick={() => setActive(i)} style={{
          flex: 1, border: 'none', background: 'none', cursor: 'pointer',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2,
          color: active === i ? accent : C.systemGray,
        }}>
          <Icon name={tab.icon} size={22} color={active === i ? accent : C.systemGray} />
          <span style={{ fontSize: 10, fontWeight: 500 }}>{tab.label}</span>
        </button>
      ))}
    </div>
  );
}

function CardComp({ props }) {
  const C = usePalette();
  const R = useRadius();
  return (
    <div style={{ background: C.background, borderRadius: R.card, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', padding: 16, fontFamily: ff }}>
      {props.title && <div style={{ fontSize: 17, fontWeight: 600, color: C.label, marginBottom: props.body ? 6 : 0 }}>{props.title}</div>}
      {props.body && <div style={{ fontSize: 15, color: C.secondaryLabel, lineHeight: 1.5 }}>{props.body}</div>}
    </div>
  );
}

function SectionComp({ props }) {
  const C = usePalette();
  return (
    <div style={{
      fontSize: 13, fontWeight: 500, color: C.systemGray, textTransform: 'uppercase',
      letterSpacing: 0.5, padding: '0 4px', marginTop: 12, fontFamily: ff,
    }}>
      {props.title}
    </div>
  );
}

function ListComp({ props }) {
  const C = usePalette();
  const R = useRadius();
  const accent = useAccent();
  const rows = props.rows || [];
  return (
    <div style={{ background: C.background, borderRadius: R.card, overflow: 'hidden', fontFamily: ff }}>
      {rows.map((row, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'center', padding: '12px 16px',
          borderBottom: i === rows.length - 1 ? 'none' : `0.5px solid ${C.separator}`,
        }}>
          {row.icon && <span style={{ marginRight: 12 }}><Icon name={row.icon} size={20} color={accent} /></span>}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 16, color: C.label }}>{row.label}</div>
            {row.detail && <div style={{ fontSize: 13, color: C.systemGray }}>{row.detail}</div>}
          </div>
          {row.trailing === 'chevron' && <span style={{ color: C.systemGray4, fontSize: 18 }}>{'›'}</span>}
          {row.trailing === 'toggle' && <MiniToggle />}
          {row.trailing === 'badge' && <BadgeComp props={{ label: '1' }} />}
        </div>
      ))}
    </div>
  );
}

function MiniToggle() {
  const accent = useAccent();
  const [on, setOn] = useState(false);
  return (
    <div onClick={() => setOn(v => !v)} style={{
      width: 44, height: 26, borderRadius: 14, cursor: 'pointer', position: 'relative',
      background: on ? accent : '#D1D1D6', transition: 'background 150ms',
    }}>
      <div style={{
        position: 'absolute', top: 2, left: on ? 20 : 2, width: 22, height: 22, borderRadius: '50%',
        background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.3)', transition: 'left 150ms',
      }} />
    </div>
  );
}

function ButtonComp({ props }) {
  const accent = useAccent();
  const R = useRadius();
  const tint = resolveColor(props.color) || accent;
  const variant = props.variant || 'primary';
  const variantStyles = {
    primary: { background: tint, color: '#fff', border: 'none' },
    secondary: { background: 'transparent', color: tint, border: `1.5px solid ${tint}` },
    text: { background: 'none', color: tint, border: 'none' },
    destructive: { background: '#FF3B30', color: '#fff', border: 'none' },
  };
  return (
    <button style={{
      ...(variantStyles[variant] || variantStyles.primary),
      width: '100%', padding: '12px 20px', fontSize: 16, fontWeight: 600,
      borderRadius: R.sm, cursor: 'pointer', fontFamily: ff,
    }}>
      {props.label}
    </button>
  );
}

function TextFieldComp({ props }) {
  const C = usePalette();
  const R = useRadius();
  return (
    <div style={{ fontFamily: ff }}>
      {props.label && <div style={{ fontSize: 13, color: C.systemGray, marginBottom: 4 }}>{props.label}</div>}
      <input readOnly placeholder={props.placeholder || ''} style={{
        width: '100%', padding: '11px 14px', fontSize: 16, border: 'none',
        background: C.systemGray6, borderRadius: R.sm, color: C.label, boxSizing: 'border-box',
      }} />
    </div>
  );
}

function SearchBarComp({ props }) {
  const C = usePalette();
  const R = useRadius();
  return (
    <div style={{ position: 'relative', fontFamily: ff }}>
      <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }}>
        <Icon name="search" size={16} color={C.systemGray} />
      </span>
      <input readOnly placeholder={props.placeholder || 'Search'} style={{
        width: '100%', padding: '9px 12px 9px 32px', fontSize: 16, border: 'none',
        background: C.systemGray6, borderRadius: R.sm, color: C.label, boxSizing: 'border-box',
      }} />
    </div>
  );
}

function ToggleComp({ props }) {
  const C = usePalette();
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 0', fontFamily: ff }}>
      <span style={{ fontSize: 16, color: C.label }}>{props.label}</span>
      <MiniToggle />
    </div>
  );
}

function SegmentedControlComp({ props }) {
  const C = usePalette();
  const accent = useAccent();
  const [active, setActive] = useState(props.selectedIndex ?? 0);
  return (
    <div style={{ display: 'flex', background: C.systemGray6, borderRadius: 100, padding: 3, gap: 4, fontFamily: ff, width: 'fit-content' }}>
      {(props.segments || []).map((seg, i) => (
        <button key={i} onClick={() => setActive(i)} style={{
          padding: '6px 14px', fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer',
          borderRadius: 100, background: active === i ? accent : 'transparent', color: active === i ? '#fff' : C.secondaryLabel,
        }}>
          {seg}
        </button>
      ))}
    </div>
  );
}

function BadgeComp({ props }) {
  const accent = useAccent();
  return (
    <span style={{
      background: resolveColor(props.color) || accent, color: '#fff', fontSize: 11, fontWeight: 700,
      padding: '2px 7px', borderRadius: 100, fontFamily: ff,
    }}>
      {props.label}
    </span>
  );
}

function AvatarComp({ props }) {
  const accent = useAccent();
  const size = props.size || 40;
  const initials = props.name ? props.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() : '?';
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', background: `${accent}22`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.38, fontWeight: 600, color: accent, fontFamily: ff,
    }}>
      {initials}
    </div>
  );
}

function gradientFor(seed) {
  let h = 0;
  for (let i = 0; i < (seed || 'x').length; i++) h = (h * 31 + seed.charCodeAt(i)) % 360;
  return `linear-gradient(135deg, hsl(${h},70%,58%), hsl(${(h + 55) % 360},68%,48%))`;
}

function ImageComp({ props }) {
  const R = useRadius();
  const height = props.height || 160;
  const base = { width: '100%', height, borderRadius: R.card, objectFit: 'cover', display: 'block' };
  if (props.style === 'gradient' || !props.query) {
    return (
      <div style={{
        ...base, background: gradientFor(props.label || props.query || 'x'),
        display: 'flex', alignItems: 'flex-end', padding: 12, boxSizing: 'border-box',
        color: '#fff', fontWeight: 600, fontFamily: ff, textShadow: '0 1px 3px rgba(0,0,0,0.35)',
      }}>
        {props.label || ''}
      </div>
    );
  }
  const seed = encodeURIComponent(props.query.toLowerCase().replace(/\s+/g, '-'));
  return <img src={`https://picsum.photos/seed/${seed}/600/${Math.round(height * 1.6)}`} alt={props.query} style={base} />;
}

function IconComp({ props }) {
  const accent = useAccent();
  return <Icon name={props.name} size={22} color={resolveColor(props.color) || accent} />;
}

const REGISTRY = {
  NavBar: null, TabBar: null, // rendered outside the body loop
  Card: CardComp, Section: SectionComp, List: ListComp, Button: ButtonComp,
  TextField: TextFieldComp, SearchBar: SearchBarComp, Toggle: ToggleComp,
  SegmentedControl: SegmentedControlComp, Badge: BadgeComp, Avatar: AvatarComp,
  Image: ImageComp, Icon: IconComp,
};

export default function DesignSystemRenderer({ spec }) {
  if (!spec || !spec.screen) {
    return <div style={{ padding: 40, textAlign: 'center', color: '#8E8E93', fontFamily: ff }}>no screen yet</div>;
  }

  const theme = spec.theme || {};
  const named = theme.palette ? NAMED_PALETTES[theme.palette] : null;
  const mode = theme.mode || named?.mode || 'light';
  const C = mode === 'dark' ? DARK : LIGHT;
  const accent = resolveColor(theme.accent) || (named && resolveColor(named.accent)) || C.accent;
  const radiusKey = theme.radius || named?.radius || 'soft';
  const radius = TOKENS.radiusPresets[radiusKey] || TOKENS.radiusPresets.soft;

  const comps = spec.screen.components || [];
  const navBar = comps.find(c => c.type === 'NavBar');
  const tabBar = comps.find(c => c.type === 'TabBar');
  const bodyComps = comps.filter(c => c.type !== 'NavBar' && c.type !== 'TabBar');

  return (
    <PaletteCtx.Provider value={C}>
      <AccentCtx.Provider value={accent}>
        <RadiusCtx.Provider value={radius}>
          <div style={{
            '--accent': accent,
            width: 375, height: 667, background: mode === 'dark' ? '#000' : C.secondaryBackground,
            display: 'flex', flexDirection: 'column', overflow: 'hidden', fontFamily: ff,
            borderRadius: 24, boxShadow: '0 12px 40px rgba(0,0,0,0.18)',
          }}>
            {navBar && <NavBarComp props={navBar.props || {}} />}
            <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {bodyComps.map((c, i) => {
                const Comp = REGISTRY[c.type];
                return Comp ? <div key={c.id || i}><Comp props={c.props || {}} /></div> : null;
              })}
            </div>
            {tabBar && <TabBarComp props={tabBar.props || {}} />}
          </div>
        </RadiusCtx.Provider>
      </AccentCtx.Provider>
    </PaletteCtx.Provider>
  );
}
