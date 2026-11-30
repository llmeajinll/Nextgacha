'use client';

import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'pixelarticons/react';
import * as s from './ticketcontainer.css';

// 자판기 배출구: 위 안내 줄 + 가로로 흐르는 티켓. 비었으면 WAITING
export default function TicketContainer({ children, status, empty }: { children: React.ReactNode; status: string; empty: boolean }) {
  const scrollRef = useRef<HTMLUListElement>(null);

  // 마우스 휠(세로)로도 가로 스크롤
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY === 0 || el.scrollWidth <= el.clientWidth) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  return (
    <div className={s.outlet}>
      <div className={s.head}>
        <span className={s.headLeft}>
          <span aria-hidden className={s.lamp} />
          TAKE YOUR TICKET
        </span>
        <span>{status}</span>
      </div>
      <div className={s.well}>
        <ul ref={scrollRef} aria-label='담은 상품' className={s.strip}>
          {empty ? (
            <li className={s.waiting}>
              <ArrowRight width={20} height={20} aria-hidden className={s.waitingIcon} />
              <span className={s.waitingText}>WAITING...</span>
              캐릭터를 고르면 교환권이 여기로 나와요
            </li>
          ) : (
            children
          )}
        </ul>
      </div>
    </div>
  );
}
