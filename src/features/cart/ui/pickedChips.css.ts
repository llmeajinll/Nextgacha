import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';
import { fluid, mobile } from '@/styles/fluid';

const { color, slate } = vars;

// 모바일 전용 (웹은 아래 티켓이 같은 내용을 보여준다)
export const chips = style({
  display: 'none',
  margin: 0,
  padding: 0,
  listStyle: 'none',
  gap: 6,
  overflowX: 'auto',
  scrollbarWidth: 'none',
  '@media': { [mobile]: { display: 'flex' } },
});

export const chip = style({
  flex: '0 0 auto',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: '6px 9px 7px',
  backgroundColor: color.blueTint,
  fontSize: fluid(12),
  lineHeight: 1,
  color: slate[600],
  whiteSpace: 'nowrap',
});

export const qty = style({ fontFamily: 'silkscreen', fontSize: fluid(10), color: color.blue1 });
