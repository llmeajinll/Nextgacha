import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capsuleState, pickNotice } from './capsuleState.ts';

type Lines = { name: string; count: number }[];
const base: { cart: Lines; keep: Lines; stock: Lines; temp: Lines } = { cart: [], keep: [], stock: [{ name: 'a', count: 10 }], temp: [] };

test('장바구니·배송 중·고르는 중을 합쳐 1인 5개 한도에서 뺀다', () => {
  const s = capsuleState('a', { ...base, cart: [{ name: 'a', count: 1 }], keep: [{ name: 'a', count: 2 }], temp: [{ name: 'a', count: 1 }] });
  assert.deepEqual([s.owned, s.picking, s.left], [3, 1, 1]);
});

test('재고가 5개보다 적으면 재고가 한도', () => {
  assert.equal(capsuleState('a', { ...base, stock: [{ name: 'a', count: 2 }], temp: [{ name: 'a', count: 1 }] }).left, 1);
});

test('이미 5개를 넘게 가진 경우와 없는 옵션은 0', () => {
  assert.equal(capsuleState('a', { ...base, keep: [{ name: 'a', count: 6 }] }).left, 0);
  assert.equal(capsuleState('b', base).left, 0);
});

test('담기 토스트: 이번에 다 차면 노랑, 이미 찼으면 분홍, 여유 있으면 없음', () => {
  const st = (o: Partial<typeof base>) => capsuleState('a', { ...base, ...o });
  assert.equal(pickNotice('a', st({ temp: [{ name: 'a', count: 3 }] })), null);
  assert.deepEqual(pickNotice('a', st({ temp: [{ name: 'a', count: 4 }] })), { tone: 'max', message: 'a — 최대 5개까지 담았어요' });
  assert.equal(pickNotice('a', st({ keep: [{ name: 'a', count: 2 }], temp: [{ name: 'a', count: 2 }] }))?.message, 'a — 장바구니·배송 중 2개 포함, 최대 5개를 다 채웠어요');
  assert.equal(pickNotice('a', st({ temp: [{ name: 'a', count: 5 }] }))?.tone, 'block');
  assert.equal(pickNotice('a', st({ keep: [{ name: 'a', count: 5 }] }))?.message, 'a — 장바구니·배송 중에 이미 5개가 있어 더 담을 수 없어요.');
});

test('담기 토스트: 재고가 한도보다 적으면 재고 이야기를 한다', () => {
  const st = (temp: number) => capsuleState('a', { ...base, stock: [{ name: 'a', count: 2 }], temp: [{ name: 'a', count: temp }] });
  assert.deepEqual(pickNotice('a', st(1)), { tone: 'max', message: 'a — 남은 재고만큼 다 담았어요' });
  assert.equal(pickNotice('a', st(2))?.message, 'a — 재고가 2개뿐이라 더 담을 수 없어요.');
});
