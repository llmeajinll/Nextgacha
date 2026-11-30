import { globalStyle, keyframes, style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';
import { fluid, mobile } from '@/styles/fluid';
import { btn, btnIcon, btnKind } from '@/styles/ui.css';

const { color, slate, tone } = vars;
const pixel = 'silkscreen';
const safe = 'env(safe-area-inset-bottom, 0px)';

// 웹: 조작판 아래쪽 · 모바일: 화면 아래 고정 구매 바 (본문 여백은 app/layout.css.ts fluidMainBuy)
export const bar = style({
  flex: '1 1 auto',
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
  '@media': {
    [mobile]: {
      position: 'fixed',
      left: 0,
      right: 0,
      bottom: 0,
      // 떠 있는 버튼(GO TOP·오류 신고, 20)보다 위, 알림 모달(1000)보다 아래
      zIndex: 22,
      gap: 10,
      padding: '6px 16px 0',
      backgroundColor: 'white',
      borderTop: `1px solid ${slate[200]}`,
    },
  },
});

export const handle = style({
  display: 'none',
  '@media': { [mobile]: { display: 'block', alignSelf: 'center', width: 40, height: 4, backgroundColor: slate[200] } },
});

// 금액 LCD
export const total = style({
  marginTop: 'auto',
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  gap: 12,
  padding: '14px 2px 2px',
  borderTop: `2px dashed ${color.blueLight}`,
  '@media': { [mobile]: { flexWrap: 'wrap', alignItems: 'baseline', gap: '6px 12px', padding: '10px 0 0' } },
});
export const totalLabel = style({ display: 'flex', flexDirection: 'column', gap: 4, '@media': { [mobile]: { display: 'contents' } } });
export const totalKey = style({ fontFamily: pixel, fontSize: 15, color: slate[500], '@media': { [mobile]: { fontSize: fluid(14) } } });
export const feeNote = style({
  fontSize: 12,
  color: slate[400],
  '@media': { [mobile]: { order: 3, flexBasis: '100%', fontSize: fluid(10) } },
});
export const totalValue = style({ display: 'inline-flex', alignItems: 'baseline', gap: 4, whiteSpace: 'nowrap', color: slate[600] });
export const won = style({ fontWeight: 700, fontSize: 22, color: color.blue1, '@media': { [mobile]: { fontSize: fluid(17) } } });
export const totalNum = style({
  fontFamily: pixel,
  fontSize: 30,
  letterSpacing: -1,
  lineHeight: 1,
  '@media': { [mobile]: { fontSize: fluid(21), letterSpacing: -0.5 } },
});

// 웹: BUY · CART · 찜 · 공유, 모바일: 찜 · 공유 · CART · BUY
export const actions = style({
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  '@media': { [mobile]: { gap: 8, paddingBottom: `calc(10px + ${safe})` } },
});
export const buy = style({ flex: '1 1 0', minWidth: 0, '@media': { [mobile]: { order: 4 } } });
export const cart = style({ flex: '1 1 0', minWidth: 0, '@media': { [mobile]: { order: 3 } } });

export const iconBox = style([
  btn,
  btnKind.neutral,
  btnIcon,
  {
    position: 'relative',
    flex: '0 0 50px',
    width: 50,
    height: 50,
    '@media': { [mobile]: { flexBasis: 48, width: 48, height: 48, order: 1 } },
  },
]);
export const share = style({ '@media': { [mobile]: { order: 2 } } });

// 안의 아이콘 버튼(HeartBtn·ImgBtn)이 칸을 채운다. 찜은 켜지면 빨강
globalStyle(`${iconBox} > button`, { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', color: slate[600] });
globalStyle(`${iconBox} > button[aria-pressed="true"]`, { color: tone.danger[2] });
globalStyle(`${iconBox} > button[aria-pressed="false"]`, { color: slate[400] });
globalStyle(`${iconBox} > button:focus-visible`, { outline: `2px solid ${color.blue2}`, outlineOffset: 2 });

const pop = keyframes({ from: { opacity: 0, transform: 'translateY(4px)' }, to: { opacity: 1, transform: 'none' } });
export const copied = style({
  position: 'absolute',
  right: 0,
  bottom: 'calc(100% + 8px)',
  padding: '5px 8px 6px',
  fontFamily: pixel,
  fontSize: 12,
  fontWeight: 400,
  lineHeight: 1,
  backgroundColor: slate[800],
  color: 'white',
  whiteSpace: 'nowrap',
  animation: `${pop} .12s steps(2) both`,
  '@media': { [mobile]: { left: 0, right: 'auto', fontSize: fluid(11) } },
});
