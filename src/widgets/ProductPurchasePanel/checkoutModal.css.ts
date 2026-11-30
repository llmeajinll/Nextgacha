import { keyframes, style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';
import { fluid, mobile } from '@/styles/fluid';

const { color, slate } = vars;
const pixel = 'silkscreen';
const m = (n: number) => ({ '@media': { [mobile]: { fontSize: fluid(n) } } });
const reduce = '(prefers-reduced-motion: reduce)';

const fade = keyframes({ from: { opacity: 0 }, to: { opacity: 1 } });
const sheetUp = keyframes({ from: { opacity: 0, transform: 'translateY(24px)' }, to: { opacity: 1, transform: 'none' } });
// 영수증이 위에서부터 인쇄되듯 나온다
const print = keyframes({ from: { clipPath: 'inset(-20px -12px 100% -12px)' }, to: { clipPath: 'inset(-20px -12px -20px -12px)' } });

// <dialog>: 웹은 가운데 420px, 모바일은 아래 바텀시트
export const dialog = style({
  padding: 0,
  border: 0,
  background: 'transparent',
  width: 'min(420px, calc(100% - 32px))',
  maxWidth: 'none',
  maxHeight: 'none',
  overflow: 'visible',
  selectors: { '&::backdrop': { backgroundColor: 'rgba(42, 58, 71, .55)', animation: `${fade} .18s ease both` } },
  '@media': { [mobile]: { width: '100%', margin: 'auto 0 0' } },
});

export const inner = style({
  maxHeight: 'calc(100vh - 48px)',
  overflowY: 'auto',
  boxSizing: 'border-box',
  padding: '16px 6px 6px',
  '@media': {
    [mobile]: {
      maxHeight: '92vh',
      padding: '14px 16px 0',
      backgroundColor: slate[100],
      animation: `${sheetUp} .26s cubic-bezier(.22,1,.36,1) both`,
    },
    [reduce]: { animation: 'none' },
  },
});

export const grab = style({
  display: 'none',
  '@media': { [mobile]: { display: 'block', margin: '0 auto 14px', width: 40, height: 4, backgroundColor: slate[300] } },
});

// 종이: 위아래 톱니 가장자리 + 하드 그림자
const zigzag = { content: '""', position: 'absolute', left: 0, right: 0, height: 10, backgroundSize: '16px 10px', backgroundRepeat: 'repeat-x' } as const;
export const paper = style({
  position: 'relative',
  margin: '10px 0',
  padding: '18px 20px 14px',
  backgroundColor: 'white',
  filter: `drop-shadow(4px 4px 0 ${color.blueLight})`,
  animation: `${print} .45s steps(6) both`,
  selectors: {
    '&::before': {
      ...zigzag,
      top: -10,
      backgroundImage: 'linear-gradient(45deg, white 50%, transparent 50%), linear-gradient(-45deg, white 50%, transparent 50%)',
    },
    '&::after': {
      ...zigzag,
      bottom: -10,
      backgroundImage: 'linear-gradient(135deg, white 50%, transparent 50%), linear-gradient(-135deg, white 50%, transparent 50%)',
    },
  },
  '@media': { [reduce]: { animation: 'none' }, [mobile]: { margin: '12px 4px 14px' } },
});

export const head = style({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, padding: '6px 0 14px', textAlign: 'center' });
export const logo = style({ fontFamily: pixel, fontSize: 26, letterSpacing: 2, lineHeight: 1, color: slate[800], ...m(23) });
export const accent = style({ color: color.blue1 });
export const receipt = style({ fontFamily: pixel, fontSize: 11, letterSpacing: 3, color: slate[500], ...m(10) });
export const muted = style({ fontSize: 12, color: slate[400], ...m(11) });

export const sec = style({ display: 'flex', flexDirection: 'column', gap: 10, padding: '14px 0', borderTop: `2px dashed ${slate[200]}` });
export const colHead = style({ display: 'flex', justifyContent: 'space-between', fontFamily: pixel, fontSize: 11, color: slate[500], ...m(10) });
export const pxLabel = style({ fontFamily: pixel, fontSize: 11, fontWeight: 400, color: slate[500], ...m(10) });

export const items = style({ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 });
// 이름 ····· 금액
export const line = style({ display: 'flex', alignItems: 'baseline', gap: 6, fontSize: 14, color: slate[600], ...m(13) });
export const lineName = style({ display: 'inline-flex', alignItems: 'center', gap: 6, minWidth: 0, color: slate[700] });
export const leader = style({ flex: '1 1 auto', minWidth: 12, borderBottom: `2px dotted ${slate[200]}`, transform: 'translateY(-4px)' });
export const qty = style({ fontFamily: pixel, fontSize: 11, color: slate[500], ...m(10) });
export const amount = style({ flex: '0 0 auto', fontFamily: pixel, fontSize: 14, color: slate[600] });
export const free = style([amount, { color: color.blue1 }]);
export const freeNote = style({ marginLeft: 4, fontSize: 12, color: slate[400] });

export const total = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  padding: '14px 0',
  borderTop: `3px double ${slate[300]}`,
  borderBottom: `3px double ${slate[300]}`,
  color: slate[600],
});
export const totalKey = style({ fontFamily: pixel, fontSize: 17, ...m(15) });
export const totalValue = style({ display: 'inline-flex', alignItems: 'baseline', gap: 3 });
export const won = style({ fontWeight: 700, fontSize: 20, color: color.blue1, ...m(18) });
export const totalNum = style({ fontFamily: pixel, fontSize: 26, letterSpacing: -0.5, lineHeight: 1, ...m(23) });

export const thanks = style({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '16px 0 4px' });
export const barcode = style({
  width: '70%',
  height: 40,
  background: `repeating-linear-gradient(90deg, ${slate[700]} 0 2px, transparent 2px 4px, ${slate[700]} 4px 5px, transparent 5px 8px, ${slate[700]} 8px 11px, transparent 11px 12px)`,
});

// 닫기 + 결제하기 (모바일은 시트 아래에 붙어 있다)
export const actions = style({
  display: 'flex',
  gap: 8,
  marginTop: 22,
  '@media': {
    [mobile]: {
      position: 'sticky',
      bottom: 0,
      marginTop: 8,
      padding: '8px 0 calc(12px + env(safe-area-inset-bottom, 0px))',
      backgroundColor: slate[100],
    },
  },
});
export const close = style({ flex: '0 0 96px' });
export const pay = style({ flex: '1 1 auto', gap: 6 });
export const payAmount = style({ fontWeight: 700 });
