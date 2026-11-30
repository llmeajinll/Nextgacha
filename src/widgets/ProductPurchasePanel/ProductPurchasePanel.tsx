'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { CardProps } from '@/entities/product/model/types';
import { ReactSlick } from '@/shared/ui';
import { useTempCart } from '@/features/cart/model';
import getOneProduct from '@/entities/product/api/getOneProduct';
import TicketPanel from './TicketPanel';
import InfoPanel from './InfoPanel';
import * as s from './productPurchasePanel.css';

const BULBS = ['new', 'hot', 'event', 'reserve', 'new', 'hot', 'event', 'reserve'] as const;

function Bulbs() {
  return (
    <span aria-hidden className={s.bulbs}>
      {BULBS.map((t, i) => (
        <span key={i} className={`${s.bulb} ${s.bulbTone[t]}`} />
      ))}
    </span>
  );
}

// 상품 상세 자판기: 간판 · 진열창(이미지) | 조작판(정보·선택·결제) · 배출구(티켓). 웹·모바일이 같은 구성이고
// 모바일은 css로 위아래로 쌓고 구매 영역을 화면 아래에 고정한다
export default function ProductPurchasePanel({ num }: { num: string }) {
  const [info, setInfo] = useState<CardProps>({} as CardProps);
  const { tempCart } = useTempCart(num);

  // 담고 나면(임시 장바구니가 바뀌면) 재고를 다시 읽는다
  useEffect(() => {
    const fetchInfo = async () => {
      const product = await getOneProduct(Number(num));
      if (product) setInfo(product);
    };
    fetchInfo();
  }, [tempCart]);

  return (
    <div className={s.machineWrap}>
      <section aria-label='상품 자판기' className={s.machine}>
        <div className={s.sign}>
          <Bulbs />
          <span className={s.signText}>
            NEXT<span className={s.signAccent}>GACHA</span>
          </span>
          <Bulbs />
        </div>
        <div className={s.body}>
          <div className={s.glassFrame}>
            {info.image?.length ? (
              <ReactSlick image={info.image} preset='small' />
            ) : (
              <Image src='/images/defaultImg.png' alt='' width={450} height={450} className={s.glassEmptyImg} />
            )}
          </div>
          <InfoPanel props={info} />
        </div>
        <TicketPanel list={info.list ?? []} />
      </section>
      <div aria-hidden className={s.legs}>
        <span className={s.leg} />
        <span className={s.leg} />
      </div>
    </div>
  );
}
