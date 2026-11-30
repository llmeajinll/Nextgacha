import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';
import { fluid, mobile } from '@/styles/fluid';

const { color, slate, tone } = vars;

// 조작판: 상품 정보 + 구매 영역
export const panel = style({
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
  padding: 16,
  backgroundColor: 'white',
  '@media': { [mobile]: { gap: 12, padding: 12 } },
});

export const head = style({ display: 'flex', flexDirection: 'column', gap: 8, '@media': { [mobile]: { gap: 6 } } });

export const title = style({
  margin: 0,
  fontSize: 22,
  fontWeight: 700,
  letterSpacing: -1,
  lineHeight: '130%',
  color: slate[600],
  wordBreak: 'keep-all',
  '@media': { [mobile]: { fontSize: fluid(17), letterSpacing: -0.8, lineHeight: '135%' } },
});

export const price = style({ margin: 0, display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: 6, color: slate[600] });
export const won = style({ fontWeight: 700, fontSize: 22, color: color.blue1, '@media': { [mobile]: { fontSize: fluid(19) } } });
export const priceNum = style({
  fontFamily: 'silkscreen',
  fontSize: 28,
  letterSpacing: -1,
  lineHeight: 1,
  '@media': { [mobile]: { fontSize: fluid(23) } },
});
export const was = style({ fontSize: 13, color: slate[400], textDecoration: 'line-through', '@media': { [mobile]: { fontSize: fluid(12) } } });
export const off = style({ fontFamily: 'silkscreen', fontSize: 12, padding: '3px 6px 4px', lineHeight: 1, backgroundColor: tone.danger.bg, color: tone.danger[2] });

export const specs = style({ display: 'flex', flexDirection: 'column', gap: 4 });
export const note = style({
  marginLeft: 6,
  fontSize: 11,
  fontWeight: 400,
  color: slate[500],
  '@media': { [mobile]: { display: 'block', margin: '3px 0 0', fontSize: fluid(10), color: slate[400] } },
});
