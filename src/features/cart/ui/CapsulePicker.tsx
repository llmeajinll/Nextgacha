'use client';

import { useState } from 'react';
import { ChevronDown, Search } from 'pixelarticons/react';
import { ModalPortal } from '@/shared/ui';
import { useDropDown } from '@/shared/hooks';
import type { CardProps } from '@/entities/product/model/types';
import { useTempCart } from '../model';
import { capsuleState } from '../lib/capsuleState';
import CapsuleOption from './CapsuleOption';
import * as s from './capsulePicker.css';

type Dropdown = ReturnType<typeof useDropDown<null>>;

// 상품 상세 "캐릭터를 선택해 주세요." 웹은 선택 칸 아래 목록, 모바일은 아래 구매 바 안에서 펼쳐진다
// dropdown을 넘기면 밖에서 열 수 있다 (아무것도 안 담고 BUY를 누르면 목록을 연다)
export default function CapsulePicker({ product, dropdown }: { product: Pick<CardProps, 'num' | 'list' | 'reserve'>; dropdown?: Dropdown }) {
  const { increase, decrease, tempCart, data } = useTempCart(product.num);
  const own = useDropDown(null);
  const { isOpen, setIsOpen, toggle, dropdownRef } = dropdown ?? own;
  const [q, setQ] = useState('');

  const list = product.list ?? [];
  // 로그인 전에는 서버 재고가 비어 오니 상품 정보의 재고로 보여준다 (담기는 increase가 막음)
  const stock = data?.stock.list.length ? data.stock.list : list;
  const rows = list.map((o, tint) => ({
    name: o.name,
    tint,
    soldOut: o.count === 0 && !product.reserve,
    ...capsuleState(o.name, { cart: data?.cart ?? [], keep: data?.keep ?? [], stock, temp: tempCart.product }),
  }));
  const shown = rows.filter((r) => r.name.includes(q.trim()));
  const atLimit = rows.some((r) => r.picking > 0 && r.left === 0);

  return (
    <>
      {isOpen && (
        <ModalPortal>
          <div className={s.dim} aria-hidden />
        </ModalPortal>
      )}
      <div ref={dropdownRef} className={s.root} onKeyDown={(e) => e.key === 'Escape' && setIsOpen(false)}>
        <button type='button' className={s.select} aria-expanded={isOpen} aria-controls='capsule-list' onClick={toggle}>
          캐릭터를 선택해 주세요.
          <ChevronDown width={16} height={16} aria-hidden className={`${s.chevron} ${isOpen ? s.chevronOpen : ''}`} />
        </button>
        {isOpen && (
          <div className={s.panel}>
            <label className={s.search}>
              <Search width={16} height={16} aria-hidden />
              <input
                type='search'
                value={q}
                onChange={(e) => setQ(e.target.value)}
                aria-label='캐릭터 이름 검색'
                placeholder='캐릭터 이름 검색'
                className={s.searchInput}
              />
            </label>
            <ul id='capsule-list' aria-label='캐릭터 목록' className={s.list}>
              {shown.map((r) => (
                <CapsuleOption
                  key={r.name}
                  {...r}
                  onPick={() => {
                    increase({ name: r.name });
                    // 목록에서 처음 고르면 닫고, 모바일 수량 버튼(이미 고른 줄)은 열어 둔다
                    if (r.picking === 0) setIsOpen(false);
                  }}
                  onDec={() => decrease({ name: r.name })}
                />
              ))}
              {shown.length === 0 && <li className={s.empty}>찾는 캐릭터가 없어요.</li>}
            </ul>
          </div>
        )}
        {atLimit && <span className={s.hint}>같은 캐릭터는 최대 5개까지 담을 수 있어요.</span>}
      </div>
    </>
  );
}
