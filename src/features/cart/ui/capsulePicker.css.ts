import { keyframes, style, styleVariants } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';
import { fluid, mobile } from '@/styles/fluid';

const { color, slate, tone, status, statusText, ink } = vars;
const pixel = 'silkscreen';
const m = (n: number) => ({ '@media': { [mobile]: { fontSize: fluid(n) } } });
const reduce = '(prefers-reduced-motion: reduce)';

export const webOnly = style({ '@media': { [mobile]: { display: 'none' } } });
export const mobileOnly = style({ display: 'none', '@media': { [mobile]: { display: 'flex' } } });

export const root = style({ position: 'relative', display: 'flex', flexDirection: 'column', gap: 8 });

export const select = style({
  width: '100%',
  height: 48,
  boxSizing: 'border-box',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  padding: '0 14px',
  border: `1px solid ${slate[200]}`,
  backgroundColor: 'white',
  font: 'inherit',
  fontSize: 15,
  color: slate[500],
  textAlign: 'left',
  cursor: 'pointer',
  selectors: {
    '&:hover': { borderColor: slate[300] },
    '&:focus-visible': { outline: `2px solid ${color.blue2}`, outlineOffset: 2 },
  },
  '@media': { [mobile]: { fontSize: 16 } },
});

export const chevron = style({ flex: '0 0 auto', transform: 'rotate(0deg)', transition: 'transform .12s steps(2)' });
export const chevronOpen = style({ transform: 'rotate(180deg)' });

const pop = keyframes({ from: { opacity: 0, transform: 'translateY(4px)' }, to: { opacity: 1, transform: 'none' } });

// 웹: 선택 칸 아래로 뜨는 목록 · 모바일: 아래 구매 바 안에서 펼쳐짐
export const panel = style({
  position: 'absolute',
  zIndex: 4,
  top: 54,
  left: 0,
  right: 0,
  border: `1px solid ${slate[200]}`,
  backgroundColor: 'white',
  animation: `${pop} .12s steps(2) both`,
  '@media': { [mobile]: { position: 'static' }, [reduce]: { animation: 'none' } },
});

export const search = style({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  height: 44,
  padding: '0 12px',
  borderBottom: `1px solid ${slate[100]}`,
  color: slate[400],
});

export const searchInput = style({
  flex: '1 1 auto',
  minWidth: 0,
  border: 0,
  outline: 'none',
  backgroundColor: 'transparent',
  font: 'inherit',
  fontSize: 15,
  color: slate[800],
  selectors: { '&::placeholder': { color: slate[500], opacity: 1 } },
});

export const list = style({
  margin: 0,
  padding: '4px 0',
  listStyle: 'none',
  maxHeight: 264,
  overflowY: 'auto',
  '@media': { [mobile]: { padding: 0, maxHeight: 'min(300px, 40vh)' } },
});

export const row = style({ display: 'flex', alignItems: 'center' });
export const rowOn = style({ backgroundColor: color.blueTint });

export const option = style({
  flex: '1 1 auto',
  minWidth: 0,
  minHeight: 44,
  boxSizing: 'border-box',
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '0 14px',
  border: 0,
  backgroundColor: 'transparent',
  font: 'inherit',
  fontSize: 14,
  color: slate[800],
  textAlign: 'left',
  cursor: 'pointer',
  selectors: {
    [`${row}:not(${rowOn}) &:hover:not(:disabled)`]: { backgroundColor: slate[50] },
    '&:disabled': { color: slate[400], cursor: 'not-allowed' },
    '&:focus-visible': { outline: `2px solid ${color.blue2}`, outlineOffset: -2 },
  },
  '@media': { [mobile]: { fontSize: fluid(14), padding: '0 8px 0 14px' } },
});

export const optionText = style({ flex: '1 1 auto', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 3, padding: '6px 0' });
export const gaugeRow = style({ display: 'flex', alignItems: 'center', gap: 6 });

export const more = style({
  whiteSpace: 'nowrap',
  fontSize: 11,
  fontWeight: 600,
  lineHeight: 1,
  padding: '4px 6px 5px',
  backgroundColor: tone.info.bg,
  color: slate[700],
  ...m(10),
});

export const badge = style({ flex: '0 0 auto', fontFamily: pixel, fontSize: 11, lineHeight: 1, padding: '4px 6px 5px', ...m(10) });
export const badgeTone = styleVariants({
  count: { backgroundColor: color.blue1, color: ink[700] },
  full: { backgroundColor: status.hot, color: statusText.hot },
  done: { backgroundColor: tone.soldout.bg, color: slate[500] },
});

export const stepper = style([mobileOnly, { flex: '0 0 auto', alignItems: 'center', marginRight: 10, backgroundColor: 'white' }]);
export const qty = style({ width: 30, textAlign: 'center', fontFamily: pixel, fontSize: fluid(15), color: slate[800] });

export const empty = style({ padding: '16px 14px', fontSize: 13, color: slate[500] });
export const hint = style({ fontSize: 13, color: slate[600], ...m(12) });

const fade = keyframes({ from: { opacity: 0 }, to: { opacity: 1 } });
// 모바일에서 목록이 열리면 뒤 화면을 어둡게 (아래 구매 바보다 한 칸 아래)
export const dim = style({
  display: 'none',
  '@media': {
    [mobile]: {
      display: 'block',
      position: 'fixed',
      inset: 0,
      zIndex: 21,
      backgroundColor: 'rgba(42, 58, 71, .45)',
      animation: `${fade} .18s ease both`,
    },
  },
});
