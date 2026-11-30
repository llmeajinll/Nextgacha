import { style } from '@vanilla-extract/css';
import { mobile } from '@/styles/fluid';

// 자판기 + 상세 탭. 모바일은 자판기만 양옆 8px (탭은 화면 끝까지)
export const panelWrap = style({
  width: '100%',
  maxWidth: 1120,
  boxSizing: 'border-box',
  margin: '0 auto',
  padding: '32px 24px 0',
  display: 'flex',
  flexDirection: 'column',
  gap: 56,
  '@media': { [mobile]: { padding: '16px 0 0', gap: 28 } },
});

// 상세 탭 내용. Q&A·리뷰는 아직 웹 폭 디자인이라 모바일에서는 이 안에서만 가로로 넘친다
export const tabWrap = style({
  width: '100%',
  maxWidth: 958,
  boxSizing: 'border-box',
  margin: '0 auto',
  padding: '32px 0 0',
  '@media': { [mobile]: { padding: '20px 0 0', overflowX: 'auto' } },
});
