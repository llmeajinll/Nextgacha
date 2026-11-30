'use client';

import React, { useEffect } from 'react';
import { useAtom } from 'jotai';
import { tempCartAtom } from '@/features/cart/model/store';
import { Ticket, TicketContainer } from '@/features/cart/ui';
import { useTempCart } from '@/features/cart/model';
import { capsuleState } from '@/features/cart/lib/capsuleState';
import useSplitRoute from '@/shared/hooks/useSplitRoute';

// 자판기 배출구 (웹). list는 상품 옵션 순서 — 캡슐 색을 고르는 데 쓴다
export default function TicketPanel({ list }: { list: { name: string }[] }) {
  const { firstRoute } = useSplitRoute();
  const isValid = firstRoute && !isNaN(Number(firstRoute));

  const { increase, decrease, erase, data } = useTempCart(firstRoute);
  const [tempCart, setTempCart] = useAtom(tempCartAtom);
  const { title, price, discount } = tempCart;

  // 상세 페이지를 떠날 때 임시 장바구니 초기화
  useEffect(() => {
    return () => setTempCart({ title: '', price: 0, num: null, discount: 0, product: [] });
  }, []);

  if (!isValid) return null;

  const unit = (price ?? 0) * (1 - discount / 100);
  // 새로 고른 캐릭터가 배출구 바로 옆(맨 앞)으로 나온다
  const items = [...tempCart.product].reverse();

  return (
    <TicketContainer status={items.length ? `${items.length}종 담음` : 'READY...'} empty={items.length === 0}>
      {items.map((v) => {
        const st = capsuleState(v.name, {
          cart: data?.cart ?? [],
          keep: data?.keep ?? [],
          stock: data?.stock.list ?? [],
          temp: tempCart.product,
        });
        const sub = [st.inCart && `장바구니 ${st.inCart}개`, st.shipping && `배송 중 ${st.shipping}개`].filter(Boolean).join(' · ');
        return (
          <Ticket
            key={v.name}
            name={v.name}
            sub={sub || title}
            tint={Math.max(0, list.findIndex((o) => o.name === v.name))}
            price={unit * v.count}
            count={v.count}
            canAdd={st.left > 0}
            onInc={() => increase({ name: v.name })}
            onDec={() => decrease({ name: v.name })}
            onRemove={() => erase({ name: v.name })}
          />
        );
      })}
    </TicketContainer>
  );
}
