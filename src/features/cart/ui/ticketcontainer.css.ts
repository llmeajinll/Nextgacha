import { keyframes, style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';
import { mobile } from '@/styles/fluid';

const { color, slate, status } = vars;
const pixel = 'silkscreen';

const blinkFrames = keyframes({ '50%': { opacity: 0.25 } });
const blinkAnim = { animation: `${blinkFrames} 1s steps(2) infinite`, '@media': { '(prefers-reduced-motion: reduce)': { animation: 'none' } } };

// 자판기 배출구 (웹 전용. 모바일은 구매 바의 칩으로 대신)
export const outlet = style({ display: 'flex', flexDirection: 'column', '@media': { [mobile]: { display: 'none' } } });

export const head = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '8px 14px',
  backgroundColor: color.blue2,
  fontFamily: pixel,
  fontSize: 12,
  color: 'white',
});
export const headLeft = style({ display: 'inline-flex', alignItems: 'center', gap: 8 });
export const lamp = style({ width: 8, height: 8, backgroundColor: status.event, ...blinkAnim });

export const well = style({
  minWidth: 0,
  overflow: 'hidden',
  backgroundColor: color.blueTint,
  boxShadow: `inset 0 4px 0 0 ${color.blueLight}, inset 0 0 0 3px ${color.blueLight}`,
});

export const strip = style({
  position: 'relative',
  margin: 0,
  padding: '14px 16px',
  listStyle: 'none',
  display: 'flex',
  alignItems: 'center',
  minHeight: 148,
  boxSizing: 'border-box',
  overflowX: 'auto',
  scrollSnapType: 'x proximity',
  scrollbarWidth: 'none',
});

export const waiting = style({
  flex: '1 1 auto',
  height: 128,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  fontSize: 13,
  color: slate[500],
});
export const waitingIcon = style({ color: color.blue1, ...blinkAnim });
export const waitingText = style({ fontFamily: pixel, fontSize: 14, color: color.blue1 });
