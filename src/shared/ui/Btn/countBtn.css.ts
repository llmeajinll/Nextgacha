import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const countBtn = style({
  width: 36,
  height: 32,
  flex: '0 0 auto',
  padding: 0,
  border: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white',
  backgroundColor: vars.color.blue1,
  cursor: 'pointer',
  selectors: {
    '&:hover:not(:disabled)': { backgroundColor: vars.color.blue2 },
    '&:disabled': { backgroundColor: vars.slate[200], cursor: 'not-allowed' },
    '&:focus-visible': { outline: `2px solid ${vars.color.blue2}`, outlineOffset: 2 },
  },
});
