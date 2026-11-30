import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';
import { fluid, mobile } from '@/styles/fluid';

export const detailText = style({
  margin: '0 0 20px',
  fontSize: 16,
  lineHeight: '160%',
  whiteSpace: 'pre-wrap',
  '@media': { [mobile]: { margin: '0 16px 16px', fontSize: fluid(15) } },
});

// 세로로 긴 이미지도 비율 그대로
export const detailImage = style({
  display: 'block',
  width: '100%',
  height: 'auto',
});

// 1인 한도 안내
export const notice = style({
  display: 'flex',
  alignItems: 'baseline',
  gap: 12,
  margin: '20px 0 0',
  padding: '14px 16px',
  border: `1px solid ${vars.color.blueLight}`,
  backgroundColor: vars.tone.info.bg,
  fontSize: 14,
  lineHeight: '150%',
  color: vars.slate[800],
  '@media': { [mobile]: { gap: 10, margin: '16px 16px 0', padding: '12px 14px', fontSize: fluid(13) } },
});
export const noticeKey = style({
  flex: '0 0 auto',
  fontFamily: 'silkscreen',
  fontSize: 12,
  color: vars.color.blueInk,
  '@media': { [mobile]: { fontSize: fluid(11) } },
});
