'use client';

import { useAtomValue } from 'jotai';
import { CapsuleDot } from '@/shared/ui';
import { tempCartAtom } from '../model/store';
import * as s from './pickedChips.css';

// 모바일 구매 바의 "담은 캐릭터" 줄. 색은 상품 옵션 순서(list)로 정한다
export default function PickedChips({ list }: { list: { name: string }[] }) {
  const { product } = useAtomValue(tempCartAtom);
  if (product.length === 0) return null;
  return (
    <ul aria-label='담은 캐릭터' className={s.chips}>
      {product.map((p) => (
        <li key={p.name} className={s.chip}>
          <CapsuleDot small tint={Math.max(0, list.findIndex((o) => o.name === p.name))} />
          {p.name}
          <span className={s.qty}>x{p.count}</span>
        </li>
      ))}
    </ul>
  );
}
