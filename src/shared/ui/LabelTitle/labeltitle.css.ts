import { vars } from '@/styles/theme.css';
import { mobile } from '@/styles/fluid';
import { style } from '@vanilla-extract/css';

export const contentStyle = style({
  color: vars.color.black1,
});

export const specTile = style({
  width: '100%',
  boxSizing: 'border-box',
  gap: 12,
  padding: '10px 12px',
  backgroundColor: vars.color.blueTint,
  '@media': { [mobile]: { gap: 10, padding: '8px 10px' } },
});
