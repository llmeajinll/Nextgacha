import { createVar, style, styleVariants } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

const { color, slate, status } = vars;

// 캐릭터(옵션) 순서대로 돌아가며 쓰는 캡슐 윗부분 색 (디자인 "캡슐 칸 정리"). 토스트 아이콘도 이 색(4 파랑 · 0 노랑 · 1 분홍)
const TINTS = { 0: status.new, 1: status.hot, 2: status.reserve, 3: status.event, 4: color.blue1 };
export const TINT_COUNT = 5;

const tintVar = createVar();
const topVar = createVar();
const botVar = createVar();
const lineVar = createVar();

export const tint = styleVariants(TINTS, (c) => ({ vars: { [tintVar]: c } }));

// item: 목록 아이콘 · owned: 이미 가진 칸(장바구니·배송 중) · picking: 지금 고른 칸 · empty: 빈 칸
export const state = styleVariants({
  item: { vars: { [topVar]: tintVar, [botVar]: 'white', [lineVar]: slate[300] } },
  owned: { vars: { [topVar]: tintVar, [botVar]: 'white', [lineVar]: slate[400] } },
  picking: { vars: { [topVar]: color.blue1, [botVar]: color.blueTint, [lineVar]: color.blue2 } },
  empty: { vars: { [topVar]: 'white', [botVar]: 'white', [lineVar]: slate[200] } },
});

export const icon = style({ display: 'block', flex: '0 0 auto' });
export const top = style({ fill: topVar });
export const bot = style({ fill: botVar });
export const line = style({ fill: lineVar });

export const gauge = style({ display: 'inline-flex', gap: 2 });

// 티켓·칩의 작은 색 네모
export const dot = style({ flex: '0 0 auto', width: 8, height: 8, backgroundColor: tintVar });
export const dotS = style({ width: 6, height: 6 });
