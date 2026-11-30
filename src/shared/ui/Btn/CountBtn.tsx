'use client';

import React from 'react';
import { Minus, Plus } from 'pixelarticons/react';
import { countBtn } from './countBtn.css';

type Props = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> & {
  type: 'minus' | 'plus';
};

// 수량 + / − (파란 네모 버튼). 상품 상세 티켓·옵션 목록에서 쓴다
export default function CountBtn({ type, className, ...rest }: Props) {
  const Icon = type === 'minus' ? Minus : Plus;
  return (
    <button
      type='button'
      aria-label={type === 'minus' ? '하나 빼기' : '하나 더하기'}
      {...rest}
      className={`${countBtn} ${className ?? ''}`}
    >
      <Icon width={14} height={14} aria-hidden />
    </button>
  );
}
