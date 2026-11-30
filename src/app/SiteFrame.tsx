'use client';

import { Suspense } from 'react';
import { usePathname } from 'next/navigation';
import { FloatingActions, Footer, MobileNav } from '@/widgets';
import { fluidContainer, fluidMain, fluidMainBuy, layoutContainer, webOnly } from './layout.css';

// 쇼핑몰은 1314px 컨테이너 + 사이트 Header, 메인·/notice·/mypage/cart·상품 상세는 모바일까지 유연한 폭, /manager/*는 자체 layout(관리자 헤더, 전체 폭)을 그대로 씀
export default function SiteFrame({
  header,
  children,
}: {
  header: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  if (pathname.startsWith('/manager')) return <Suspense>{children}</Suspense>;

  // 상품 상세(/24, /24/info …): 모바일은 아래 탭 바 대신 구매 바가 화면 아래에 고정된다
  const isDetail = /^\/\d+(\/|$)/.test(pathname);

  // 모바일 디자인이 있는 화면만 유연한 폭 (마이페이지는 장바구니만 있음, 좋아요·주문 내역은 아직 고정 폭)
  if (isDetail || pathname === '/' || pathname === '/notice' || pathname.startsWith('/notice/') || pathname === '/mypage/cart') {
    return (
      <div className={fluidContainer}>
        <div className={webOnly}>{header}</div>
        <MobileNav tabs={!isDetail} />
        {/* 푸터를 본문과 같은 경계에 둔다. 밖에 두면 본문이 스트리밍으로 들어올 때 먼저 그려진 푸터가 밀려 CLS가 생긴다 */}
        <Suspense>
          <main className={isDetail ? fluidMainBuy : fluidMain}>{children}</main>
          <Footer />
        </Suspense>
        <FloatingActions lift={isDetail ? 'buy' : pathname === '/mypage/cart' ? 'navPay' : 'nav'} />
      </div>
    );
  }

  return (
    <div className={layoutContainer}>
      {header}
      <Suspense>
        <main>{children}</main>
        <Footer />
      </Suspense>
      <FloatingActions />
    </div>
  );
}
