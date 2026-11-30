'use client';

import React, { useEffect, useRef } from 'react';
import { useAtomValue } from 'jotai';
import { Btn, CapsuleDot } from '@/shared/ui';
import { useToast } from '@/shared/hooks';
import { comma } from '@/shared/lib/comma';
import { toKoreaTime } from '@/shared/lib/koreaTime';
import { tempCartAtom } from '@/features/cart/model/store';
import AddressEditor from '@/features/address/ui/AddressEditor';
import usePayment from '@/features/purchase/model/usePayment';
import * as s from './checkoutModal.css';

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  // 상품 옵션 순서 (캡슐 색)
  list: { name: string }[];
  order: { subtotal: number; shipping: number; total: number };
};

// 디자인 "주문 확인 모달 정리": BUY → 영수증으로 무엇을 사는지·배송지를 확인하고 결제창으로.
// 웹은 가운데 모달, 모바일은 바텀시트. <dialog>라 Esc·포커스 가두기는 브라우저가 해 준다
export default function CheckoutModal({ open, onClose, title, list, order }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const tempCart = useAtomValue(tempCartAtom);
  const { showToast } = useToast();
  const { pay } = usePayment();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const unit = (tempCart.price ?? 0) * (1 - tempCart.discount / 100);
  const free = order.shipping === 0;

  // 모달을 닫고 결제창을 연다 (확인할 내용은 모달에서 봤으니 진행 안내는 토스트로)
  const onPay = () => {
    onClose();
    showToast('결제창을 여는 중이에요');
    pay({ price: order.total, list: [{ num: tempCart.num, product: tempCart.product }], usedPoint: 0 });
  };

  return (
    <dialog
      ref={ref}
      aria-label='주문 확인'
      className={s.dialog}
      onClose={onClose}
      // 바깥(어두운 곳)을 누르면 닫는다. 안쪽 내용은 inner가 덮고 있어 여기로 오지 않음
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {open && (
        <div className={s.inner}>
          <span aria-hidden className={s.grab} />
          <div className={s.paper}>
            <div className={s.head}>
              <span className={s.logo}>
                NEXT<span className={s.accent}>GACHA</span>
              </span>
              <span className={s.receipt}>* RECEIPT *</span>
              <span className={s.muted}>{toKoreaTime(new Date()).format('YYYY.MM.DD HH:mm')} · 주문 확인</span>
            </div>

            <section className={s.sec}>
              <div className={s.colHead}>
                <span>ITEM</span>
                <span>PRICE</span>
              </div>
              <span className={s.muted}>{title}</span>
              <ul className={s.items}>
                {tempCart.product.map((p) => (
                  <li key={p.name} className={s.line}>
                    <span className={s.lineName}>
                      <CapsuleDot small tint={Math.max(0, list.findIndex((o) => o.name === p.name))} />
                      {p.name} <span className={s.qty}>x{p.count}</span>
                    </span>
                    <span aria-hidden className={s.leader} />
                    <span className={s.amount}>₩{comma(unit * p.count)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className={s.sec}>
              <AddressEditor title={<span className={s.pxLabel}>SHIP TO</span>} />
            </section>

            <section className={s.sec}>
              <div className={s.line}>
                <span>상품 금액</span>
                <span aria-hidden className={s.leader} />
                <span className={s.amount}>₩{comma(order.subtotal)}</span>
              </div>
              <div className={s.line}>
                <span>택배비{free && <span className={s.freeNote}>5만원↑ 무료</span>}</span>
                <span aria-hidden className={s.leader} />
                <span className={free ? s.free : s.amount}>{free ? 'FREE' : `₩${comma(order.shipping)}`}</span>
              </div>
            </section>

            <div className={s.total}>
              <span className={s.totalKey}>TOTAL</span>
              <span className={s.totalValue}>
                <span className={s.won}>₩</span>
                <span className={s.totalNum}>{comma(order.total)}</span>
              </span>
            </div>
            <div className={s.thanks}>
              <div aria-hidden className={s.barcode} />
              <span className={s.receipt}>THANK YOU!</span>
            </div>
          </div>

          <div className={s.actions}>
            <Btn kind='neutral' scale='l' className={s.close} onClick={onClose}>
              닫기
            </Btn>
            <Btn kind='primary' scale='l' className={s.pay} onClick={onPay}>
              <span className={s.payAmount}>₩{comma(order.total)}</span> 결제하기
            </Btn>
          </div>
        </div>
      )}
    </dialog>
  );
}
