import { style } from '@vanilla-extract/css';
import { fluid, mobile } from '@/styles/fluid';
import { utab, utabs } from '@/styles/ui.css';

export const tabs = style([utabs, { gap: 0 }]);

export const tab = style([
  utab,
  {
    flex: '1 1 0',
    justifyContent: 'center',
    fontFamily: 'silkscreen',
    fontSize: 16,
    letterSpacing: -0.5,
    '@media': { [mobile]: { padding: '0 8px', fontSize: fluid(14) } },
  },
]);
