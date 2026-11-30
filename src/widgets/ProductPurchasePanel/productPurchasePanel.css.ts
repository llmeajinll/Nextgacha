import { keyframes, style, styleVariants } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';
import { fluid, mobile } from '@/styles/fluid';

const { color, slate, status } = vars;
const web = 'screen and (min-width: 1024px)';

// 픽셀 모서리 (12px 계단 두 칸)
const notch =
  'polygon(12px 0, calc(100% - 12px) 0, calc(100% - 12px) 6px, calc(100% - 6px) 6px, calc(100% - 6px) 12px, 100% 12px, 100% calc(100% - 12px), calc(100% - 6px) calc(100% - 12px), calc(100% - 6px) calc(100% - 6px), calc(100% - 12px) calc(100% - 6px), calc(100% - 12px) 100%, 12px 100%, 12px calc(100% - 6px), 6px calc(100% - 6px), 6px calc(100% - 12px), 0 calc(100% - 12px), 0 12px, 6px 12px, 6px 6px, 12px 6px)';

// 모서리 자르기(clip-path)·그림자(filter)는 웹에만: 모바일은 구매 바가 이 안에서 화면 아래로 고정되는데,
// 조상에 filter/clip-path가 있으면 position: fixed가 화면이 아니라 이 상자에 붙거나 잘린다
export const machineWrap = style({
  display: 'flex',
  flexDirection: 'column',
  '@media': {
    [web]: { filter: `drop-shadow(6px 6px 0 ${color.blueLight})` },
    [mobile]: { margin: '0 8px' },
  },
});

export const machine = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  padding: '18px 20px 20px',
  backgroundColor: color.blue1,
  '@media': {
    [web]: { clipPath: notch },
    [mobile]: { gap: 8, padding: 10, boxShadow: `4px 4px 0 0 ${color.blueLight}` },
  },
});

// 간판: 전구 · NEXTGACHA · 전구
export const sign = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 16,
  padding: '10px 16px',
  backgroundColor: 'white',
  boxShadow: `inset 0 -3px 0 0 ${color.blueLight}`,
  '@media': { [mobile]: { gap: 8, padding: '8px 10px' } },
});

export const bulbs = style({ display: 'flex', gap: 6, '@media': { [mobile]: { gap: 4 } } });

const blink = keyframes({ '50%': { opacity: 0.35 } });
export const bulb = style({
  width: 8,
  height: 8,
  animation: `${blink} 1.2s steps(2) infinite`,
  selectors: { '&:nth-child(2n)': { animationDelay: '.6s' } },
  '@media': {
    [mobile]: { width: 6, height: 6, selectors: { '&:nth-child(n+5)': { display: 'none' } } },
    '(prefers-reduced-motion: reduce)': { animation: 'none' },
  },
});
export const bulbTone = styleVariants({
  new: { backgroundColor: status.new },
  hot: { backgroundColor: status.hot },
  event: { backgroundColor: status.event },
  reserve: { backgroundColor: status.reserve },
});

export const signText = style({
  fontFamily: 'silkscreen',
  fontSize: 22,
  letterSpacing: 2,
  lineHeight: 1,
  color: slate[800],
  '@media': { [mobile]: { fontSize: fluid(15), letterSpacing: 1.5 } },
});
export const signAccent = style({ color: color.blue1 });

// 웹: 진열창 | 조작판 두 칸, 모바일: 위아래
export const body = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 16,
  alignItems: 'stretch',
  '@media': { [mobile]: { display: 'flex', flexDirection: 'column', gap: 8 } },
});

// 진열창: 파란 테두리 안 흰 유리 + 안쪽 그림자·비스듬한 반사광 (이미지는 가운데)
export const glassFrame = style({
  position: 'relative',
  minWidth: 0,
  minHeight: 420,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  border: `10px solid ${color.blue2}`,
  backgroundColor: 'white',
  overflow: 'hidden',
  selectors: {
    '&::after': {
      content: '""',
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      boxShadow: `inset 4px 4px 0 0 ${color.blueLight}`,
      background:
        'linear-gradient(115deg, transparent 0 18%, rgba(255,255,255,.55) 18% 24%, transparent 24% 30%, rgba(255,255,255,.4) 30% 32%, transparent 32%)',
    },
  },
  '@media': { [mobile]: { minHeight: 0, borderWidth: 8 } },
});

// 이미지가 없는 상품
export const glassEmptyImg = style({ display: 'block', width: '100%', height: 'auto' });

export const legs = style({ display: 'flex', justifyContent: 'space-between', padding: '0 40px', '@media': { [mobile]: { padding: '0 24px' } } });
export const leg = style({ width: 56, height: 12, backgroundColor: color.blue2, '@media': { [mobile]: { width: 40, height: 8 } } });
