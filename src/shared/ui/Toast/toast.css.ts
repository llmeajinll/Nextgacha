import { keyframes, style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';
import { fluid, mobile } from '@/styles/fluid';

const { color, slate } = vars;

// 픽셀 계단 모서리 (6px · 3px)
const corners =
  'polygon(6px 0, calc(100% - 6px) 0, calc(100% - 6px) 3px, calc(100% - 3px) 3px, calc(100% - 3px) 6px, 100% 6px, 100% calc(100% - 6px), calc(100% - 3px) calc(100% - 6px), calc(100% - 3px) calc(100% - 3px), calc(100% - 6px) calc(100% - 3px), calc(100% - 6px) 100%, 6px 100%, 6px calc(100% - 3px), 3px calc(100% - 3px), 3px calc(100% - 6px), 0 calc(100% - 6px), 0 6px, 3px 6px, 3px 3px, 6px 3px)';

const upWeb = keyframes({ from: { opacity: 0, transform: 'translate(-50%, 12px)' }, to: { opacity: 1, transform: 'translate(-50%, 0)' } });
const downMobile = keyframes({ from: { opacity: 0, transform: 'translateY(-12px)' }, to: { opacity: 1, transform: 'none' } });

// 웹: 화면 아래 가운데 · 모바일: 헤더 아래 (하단 구매 바와 겹치지 않게). 모달(1000, dialog)보다 아래
export const wrap = style({
  position: 'fixed',
  zIndex: 25,
  left: '50%',
  bottom: 32,
  width: 'max-content',
  maxWidth: 'min(480px, calc(100% - 32px))',
  transform: 'translateX(-50%)',
  filter: `drop-shadow(3px 3px 0 ${color.blueLight})`,
  animation: `${upWeb} .22s steps(3) both`,
  '@media': {
    [mobile]: { left: 16, right: 16, top: 68, bottom: 'auto', width: 'auto', maxWidth: 'none', transform: 'none', animationName: downMobile },
    '(prefers-reduced-motion: reduce)': { animation: 'none' },
  },
});

export const border = style({ padding: 2, backgroundColor: color.blue1, clipPath: corners });

export const body = style({
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '10px 12px',
  backgroundColor: 'white',
  clipPath: corners,
});

export const text = style({
  flex: '1 1 auto',
  minWidth: 0,
  fontSize: 14,
  lineHeight: '140%',
  color: slate[700],
  '@media': { [mobile]: { fontSize: fluid(13) } },
});

export const action = style({
  flex: '0 0 auto',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 2,
  minHeight: 30,
  padding: '0 4px',
  fontFamily: 'silkscreen',
  fontSize: 13,
  color: color.blue1,
  whiteSpace: 'nowrap',
  selectors: { '&:focus-visible': { outline: `2px solid ${color.blue2}`, outlineOffset: 2 } },
});
