'use client';

import React from 'react';
import { LabelTitle } from '@/shared/ui';
import { TagContainer } from '@/entities/product/ui';
import { CardProps } from '@/entities/product/model/types';
import { comma } from '@/shared/lib/comma';
import { toKoreaTime } from '@/shared/lib/koreaTime';
import { FREE_SHIPPING_MIN, SHIPPING_FEE } from '@/features/purchase/lib/orderPolicy';
import PurchaseBar from './PurchaseBar';
import * as s from './infoPanel.css';

// 자판기 조작판: 태그 · 상품명 · 가격 · 정보 칸 + 구매 영역(PurchaseBar)
export default function InfoPanel({ props }: { props: CardProps }) {
  const discountPrice = props.price * (1 - props.discount / 100) || 0;

  return (
    <div className={s.panel}>
      <div className={s.head}>
        <TagContainer create={props.create} reserve={props.reserve} />
        <h1 className={s.title}>{props.title}</h1>
        <p className={s.price} aria-label={`${comma(discountPrice)}원`}>
          <span className={s.won}>₩</span>
          <span className={s.priceNum}>{comma(discountPrice)}</span>
          {props.isDiscount && (
            <>
              <span className={s.was}>{comma(props.price)}원</span>
              <span className={s.off}>-{props.discount}%</span>
            </>
          )}
        </p>
      </div>

      <div className={s.specs}>
        {props.reserve && <LabelTitle status='spec' label='SHIP' content={`${toKoreaTime(props.reserve).format('YYYY.MM.DD')} 발송`} />}
        {props.reserveStart && props.reserveEnd && (
          <LabelTitle
            status='spec'
            label='PREORDER'
            content={`${toKoreaTime(props.reserveStart).format('YYYY.MM.DD')} ~ ${toKoreaTime(props.reserveEnd).format('YYYY.MM.DD')}`}
          />
        )}
        <LabelTitle status='spec' label='LINEUP' content={`전 ${props.list?.length ?? 0}종`} />
        <LabelTitle status='spec' label='MAKER' content={props.company ?? ''} />
        <LabelTitle
          status='spec'
          label='DELIVERY'
          content={
            <>
              {comma(SHIPPING_FEE)}원<span className={s.note}>{comma(FREE_SHIPPING_MIN)}원 이상 무료</span>
            </>
          }
        />
        <LabelTitle status='spec' label='POINT' content={`${Math.floor(discountPrice * 0.01)}P 적립`} />
      </div>

      <PurchaseBar product={props} />
    </div>
  );
}
