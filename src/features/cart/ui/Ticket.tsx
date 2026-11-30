'use client';

import React from 'react';
import { CapsuleDot, CountBtn, ImgBtn } from '@/shared/ui';
import { comma } from '@/shared/lib/comma';
import * as s from './ticket.css';

// 티켓 테두리: 양옆 톱니 + 위아래 반원 홈 (320×128)
const SHAPE =
  'M10 0 L227 0 A9 9 0 0 0 245 0 L310 0 A10 10 0 0 0 320 10 L320 19 A5 5 0 0 0 320 29 L320 39 A5 5 0 0 0 320 49 L320 59 A5 5 0 0 0 320 69 L320 79 A5 5 0 0 0 320 89 L320 99 A5 5 0 0 0 320 109 L320 118 A10 10 0 0 0 310 128 L245 128 A9 9 0 0 0 227 128 L10 128 A10 10 0 0 0 0 118 L0 109 A5 5 0 0 0 0 99 L0 89 A5 5 0 0 0 0 79 L0 69 A5 5 0 0 0 0 59 L0 49 A5 5 0 0 0 0 39 L0 29 A5 5 0 0 0 0 19 L0 10 A10 10 0 0 0 10 0 Z';

type Props = {
  name: string;
  sub: string;
  tint: number;
  price: number;
  count: number;
  canAdd: boolean;
  onInc: () => void;
  onDec: () => void;
  onRemove: () => void;
};

// 상품 상세 배출구의 교환권 한 장 = 임시 장바구니의 한 캐릭터
export default function Ticket({ name, sub, tint, price, count, canAdd, onInc, onDec, onRemove }: Props) {
  return (
    <li className={s.ticket}>
      <svg width='320' height='128' viewBox='-1 -1 322 130' aria-hidden className={s.shape}>
        <path d={SHAPE} className={s.shapeFill} />
        <line x1='236' y1='14' x2='236' y2='114' className={s.shapeCut} />
      </svg>
      <div className={s.face}>
        <span aria-hidden className={s.watermark}>
          NEXTGACHA
        </span>
        <span className={s.name}>
          <CapsuleDot tint={tint} />
          <span className={s.nameText}>{name}</span>
        </span>
        <span className={s.sub}>{sub}</span>
        <span className={s.priceRow}>
          <span className={s.price}>₩{comma(price)}</span>
          <ImgBtn img='trash' size={16} title={`${name} 빼기`} onClick={onRemove} className={s.remove} />
        </span>
      </div>
      <div role='group' aria-label={`${name} 수량`} className={s.stepper}>
        <CountBtn type='plus' aria-label={`${name} 하나 더하기`} disabled={!canAdd} onClick={onInc} />
        <span aria-live='polite' className={s.count}>
          {count}
        </span>
        <CountBtn type='minus' aria-label={`${name} 하나 빼기`} disabled={count <= 1} onClick={onDec} />
      </div>
    </li>
  );
}
