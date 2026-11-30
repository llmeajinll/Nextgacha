import { keyframes, style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

const { color, slate } = vars;
const pixel = 'silkscreen';

// 새로 고른 캐릭터 티켓이 배출구에서 밀려 나온다
const print = keyframes({
  '0%': { transform: 'translateX(-318px)' },
  '70%': { transform: 'translateX(6px)' },
  '100%': { transform: 'translateX(0)' },
});

export const ticket = style({
  position: 'relative',
  flex: '0 0 320px',
  height: 128,
  scrollSnapAlign: 'start',
  animation: `${print} .7s cubic-bezier(.22,1,.36,1) both`,
  selectors: { '& + &': { marginLeft: -2 } },
  '@media': { '(prefers-reduced-motion: reduce)': { animation: 'none' } },
});

export const shape = style({ position: 'absolute', inset: 0, overflow: 'visible' });
export const shapeFill = style({ fill: color.blueLight, stroke: color.blue0, strokeWidth: 2 });
export const shapeCut = style({ stroke: color.blue1, strokeWidth: 2, strokeDasharray: '4 4' });

export const face = style({
  position: 'absolute',
  left: 16,
  top: 14,
  width: 204,
  height: 100,
  boxSizing: 'border-box',
  padding: '10px 12px',
  backgroundColor: 'white',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
});

export const watermark = style({
  position: 'absolute',
  right: -6,
  top: 34,
  transform: 'rotate(-14deg)',
  fontFamily: pixel,
  fontSize: 22,
  letterSpacing: 1,
  color: color.blueBg,
  pointerEvents: 'none',
  whiteSpace: 'nowrap',
});

export const name = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  fontSize: 16,
  fontWeight: 600,
  letterSpacing: -0.4,
  lineHeight: '135%',
  color: slate[800],
});

const ellipsis = { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } as const;
export const nameText = style(ellipsis);
export const sub = style({ position: 'relative', fontSize: 12, color: slate[600], ...ellipsis });

export const priceRow = style({ position: 'relative', marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' });
export const price = style({ fontFamily: pixel, fontSize: 14, color: slate[700] });
export const remove = style({ width: 28, height: 28, alignItems: 'center', justifyContent: 'center' });

export const stepper = style({ position: 'absolute', left: 254, top: 16, display: 'flex', flexDirection: 'column', alignItems: 'center' });
export const count = style({
  width: 36,
  height: 30,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: 'white',
  fontFamily: pixel,
  fontSize: 18,
  color: slate[800],
});
