import { createVar, globalStyle, style } from '@vanilla-extract/css';
import { mobile } from '@/styles/fluid';
import { vars } from '@/styles/theme.css';

export const rotateVar = createVar();

export const sliderContainer = style({
  // width: '450px',
  // height: '450px',
  //   color: vars.color.black3,
  //   fontSize: '20px',
  //   lineHeight: '60px',
  //   textAlign: 'center',
  border: `1px solid ${vars.color.gray1}`,
  //   marginTop: '15px',
});

export const lever = style({
  boxSizing: 'border-box',
  position: 'absolute',
  height: 151,
  width: 151,
  bottom: 0,
  translate: '-50%',
  left: '50%',
  borderRadius: '50%',
  border: `1px solid ${vars.color.gray1}`,
  backgroundColor: vars.slate[50],
});

export const handle = style({
  position: 'absolute',
  width: 40,
  height: 136,
  backgroundColor: vars.slate[100],
  borderRadius: 20,
  translate: '-50% -50%',
  left: '50%',
  top: '50%',
  zIndex: 5,
  transform: `rotate(${rotateVar})`,
  transition: 'transform 0.4s ease-in-out',
});

export const dot = style({
  position: 'absolute',
  width: 8,
  height: 8,
  backgroundColor: vars.color.blue1,
  borderRadius: '50%',
  translate: '-50%',
  left: '50%',
  top: 6,
  cursor: 'pointer',
});

export const slices = style({
  position: 'absolute',
  width: 8,
  height: 8,
  backgroundColor: vars.color.gray1,
  borderRadius: '50%',
  translate: '-50% -50%',
  left: '50%',
  top: '50%',
  cursor: 'pointer',
  transform: `rotate(${rotateVar}) translate(0px, -58px)`,
});

// ── small: 상품 상세 자판기 진열창 안 (폭에 맞춰 늘고 주는 정사각 이미지 + 아래 픽셀 점) ──
const { color } = vars;
export const glass = style({ width: '100%' });
globalStyle(`${glass} .slick-slider`, { marginBottom: 0 });
globalStyle(`${glass} img`, { display: 'block', width: '100%', height: 'auto', aspectRatio: '1', objectFit: 'contain' });
globalStyle(`${glass} .slick-dots`, {
  position: 'static',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 8,
  height: 16,
  margin: '10px 0',
  '@media': { [mobile]: { gap: 6, height: 12, margin: '8px 0' } },
});
globalStyle(`${glass} .slick-dots li`, { width: 8, height: 8, margin: 0, '@media': { [mobile]: { width: 6, height: 6 } } });
globalStyle(`${glass} .slick-dots li.slick-active`, { width: 20, '@media': { [mobile]: { width: 18 } } });
globalStyle(`${glass} .slick-dots li button`, { width: '100%', height: '100%', padding: 0, backgroundColor: color.blueLight });
globalStyle(`${glass} .slick-dots li.slick-active button`, { backgroundColor: color.blue1 });
globalStyle(`${glass} .slick-dots li button:before`, { content: 'none' });
globalStyle(`${glass} .slick-dots li button:focus-visible`, { outline: `2px solid ${color.blue2}`, outlineOffset: 2 });
