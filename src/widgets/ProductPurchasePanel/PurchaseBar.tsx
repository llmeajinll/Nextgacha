'use client';

import React, { useState } from 'react';
import { useAtomValue } from 'jotai';
import { Btn, ImgBtn } from '@/shared/ui';
import { useDropDown, useToast } from '@/shared/hooks';
import { comma } from '@/shared/lib/comma';
import { HeartBtn } from '@/entities/product/ui';
import { CardProps } from '@/entities/product/model/types';
import { tempCartAtom } from '@/features/cart/model/store';
import { useAddToCart } from '@/features/cart/model';
import { CapsulePicker, PickedChips } from '@/features/cart/ui';
import RestockAlert from '@/features/purchase/ui/RestockAlert';
import { calcOrder, FREE_SHIPPING_MIN, SHIPPING_FEE } from '@/features/purchase/lib/orderPolicy';
import CheckoutModal from './CheckoutModal';
import * as s from './purchaseBar.css';

// 캐릭터 고르기 · 금액 · BUY/CART/찜/공유. 웹은 조작판 안, 모바일은 css로 화면 아래 고정 바가 된다
export default function PurchaseBar({ product }: { product: CardProps }) {
  const tempCart = useAtomValue(tempCartAtom);
  const { showToast } = useToast();
  const { addToCart } = useAddToCart();
  const picker = useDropDown(null);
  const [copied, setCopied] = useState(false);
  const [checkout, setCheckout] = useState(false);

  const { num, price, discount, product: picked } = tempCart;
  const pcs = picked.reduce((a, b) => a + b.count, 0);
  // 서버(verifyOrder)와 같은 orderPolicy.calcOrder: 50,000원 미만이면 배송비 추가
  const order =
    num !== null && pcs > 0 ? calcOrder([{ num, price: price ?? 0, discount }], [{ num, product: picked }], 0) : null;

  // 낙관적 업데이트: 서버 응답을 기다리지 않고 바로 비우고 안내한다 (useAddToCart)
  const onClickCart = () => {
    if (num === null || pcs === 0) return showToast('담은 상품이 없습니다.');
    addToCart({ num, updatedArray: picked });
  };

  // 아무것도 안 담았으면 주문 확인 대신 캐릭터 목록을 연다
  const onClickBuy = () => (order ? setCheckout(true) : picker.setIsOpen(true));

  const onShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={s.bar}>
      <span aria-hidden className={s.handle} />
      <CapsulePicker product={product} dropdown={picker} />
      <PickedChips list={product.list ?? []} />
      {!product.reserve && <RestockAlert product={product} />}

      <div className={s.total} aria-live='polite'>
        <span className={s.totalLabel}>
          <span className={s.totalKey}>TOTAL{pcs > 0 && ` · ${pcs} PCS`}</span>
          <span className={s.feeNote}>
            택배비 {comma(SHIPPING_FEE)}원 · {comma(FREE_SHIPPING_MIN)}원 이상 구매 시 무료
          </span>
        </span>
        <span className={s.totalValue}>
          <span className={s.won}>₩</span>
          <span className={s.totalNum}>{comma(order?.total ?? 0)}</span>
        </span>
      </div>

      <div className={s.actions}>
        <Btn kind='primary' scale='l' px className={s.buy} onClick={onClickBuy}>
          BUY
        </Btn>
        <Btn kind='secondary' scale='l' px className={s.cart} onClick={onClickCart}>
          CART
        </Btn>
        <span className={s.iconBox}>
          <HeartBtn size={24} num={product.num} status={product.like} />
        </span>
        <span className={`${s.iconBox} ${s.share}`}>
          <ImgBtn img='share' size={22} title='주소 복사' onClick={onShare} />
          {copied && (
            <span role='status' className={s.copied}>
              COPY!
            </span>
          )}
        </span>
      </div>
      {order && (
        <CheckoutModal open={checkout} onClose={() => setCheckout(false)} title={product.title} list={product.list ?? []} order={order} />
      )}
    </div>
  );
}
