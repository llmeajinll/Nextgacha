import type { Stock } from '../model/types';

// purchase/lib/orderPolicy의 MAX_PER_ITEM과 같은 값 (feature끼리는 import하지 않는다)
const MAX_PER_ITEM = 5;

const countIn = (list: Stock[], name: string) => list.find((v) => v.name === name)?.count ?? 0;

// 상품 상세에서 한 캐릭터의 담기 상태. useTempCart.increase(담기 허용)와 화면(게이지·FULL·N개 더 가능)이 같은 값을 본다
// owned: 장바구니 + 배송 중, picking: 지금 고르는 중(임시 장바구니), left: 더 담을 수 있는 개수
export function capsuleState(
  name: string,
  { cart, keep, stock, temp }: { cart: Stock[]; keep: Stock[]; stock: Stock[]; temp: Stock[] },
) {
  const inCart = countIn(cart, name);
  const shipping = countIn(keep, name);
  const stockCount = countIn(stock, name);
  const owned = inCart + shipping;
  const picking = countIn(temp, name);
  const left = Math.max(0, Math.min(MAX_PER_ITEM, stockCount) - owned - picking);
  return { inCart, shipping, stockCount, owned, picking, left };
}

type State = ReturnType<typeof capsuleState>;

// 하나 더 담으려 할 때 띄울 토스트 (디자인 "Toast 정리": "캐릭터 이름 — 무슨 일"). st는 담기 전 상태
// 이번에 다 차면 max(노랑), 이미 다 찼으면 block(분홍), 아니면 null
export function pickNotice(name: string, st: State): { message: string; tone: 'max' | 'block' } | null {
  const stockLimited = st.stockCount < MAX_PER_ITEM;
  if (st.left === 0) {
    if (st.owned + st.picking < MAX_PER_ITEM && stockLimited)
      return { tone: 'block', message: `${name} — 재고가 ${st.stockCount}개뿐이라 더 담을 수 없어요.` };
    if (st.owned >= MAX_PER_ITEM)
      return { tone: 'block', message: `${name} — 장바구니·배송 중에 이미 ${MAX_PER_ITEM}개가 있어 더 담을 수 없어요.` };
    return { tone: 'block', message: `${name} — 최대 ${MAX_PER_ITEM}개를 다 채워서 더 담을 수 없어요.` };
  }
  if (st.left > 1) return null;
  if (st.owned + st.picking + 1 < MAX_PER_ITEM && stockLimited) return { tone: 'max', message: `${name} — 남은 재고만큼 다 담았어요` };
  if (st.owned > 0) return { tone: 'max', message: `${name} — 장바구니·배송 중 ${st.owned}개 포함, 최대 ${MAX_PER_ITEM}개를 다 채웠어요` };
  return { tone: 'max', message: `${name} — 최대 ${MAX_PER_ITEM}개까지 담았어요` };
}
