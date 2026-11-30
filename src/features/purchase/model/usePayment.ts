'use client';

import { useAtomValue } from 'jotai';
import { loadTossPayments } from '@tosspayments/tosspayments-sdk';
import { v4 as uuidv4 } from 'uuid';
import { userInfoAtom } from '@/entities/user/model/store';

export type PayInput = {
  price: number;
  list: { num: number | null; product: { name: string; count: number }[] }[];
  usedPoint: number;
};

// 결제창(토스) 열기. 마이페이지 장바구니 BuyBtn과 상품 상세 주문 확인 모달이 같이 쓴다
// 금액은 화면 표시용일 뿐이고, 승인할 때 서버(verifyOrder)가 DB 기준으로 다시 계산한다
export default function usePayment() {
  const { data: user, isPending } = useAtomValue(userInfoAtom);

  // 결제창을 열었으면 true (검사에서 막히면 false)
  const pay = async ({ price, list, usedPoint }: PayInput) => {
    // 로그인 전에도 /api/getUser는 빈 사용자(email '')를 돌려주므로 email로 판단한다
    if (!user?.email) {
      alert('로그인 후 구매할 수 있습니다.');
      return false;
    }
    if (price === 0) {
      alert('담은 제품이 없습니다.');
      return false;
    }
    if (list.some((val) => val.num === null)) {
      alert('빈값이 들어있습니다.');
      return false;
    }
    if (user.address === '') {
      alert('배송지를 입력해주세요.');
      return false;
    }

    const result = await fetch('/api/postCheckStock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ list }),
    })
      .then((res) => res.json())
      .catch((err) => console.error(err));

    if (result?.ok !== true) {
      window.alert(result?.message ?? '재고 확인에 실패했습니다.');
      return false;
    }
    localStorage.setItem('pending_order_items', JSON.stringify(list));
    localStorage.setItem('address', JSON.stringify(user.address));
    localStorage.setItem('used_point', JSON.stringify(usedPoint));

    const tossPayments = await loadTossPayments(process.env.NEXT_PUBLIC_TOSSPAYMENTS_CLIENT_KEY || '');
    const payment = tossPayments.payment({ customerKey: uuidv4() });
    await payment
      .requestPayment({
        method: 'CARD',
        amount: { currency: 'KRW', value: price },
        orderId: `order_${Date.now()}`,
        orderName: 'NextGacha 결재',
        successUrl: `${window.location.origin}/success`,
        failUrl: `${window.location.origin}/fail`,
        card: {
          useCardPoint: false,
          useAppCardOnly: false, // 앱카드 전용 결제를 끄면 일반 선택창이 뜹니다
        },
      })
      .catch((err) => console.error('err : ', err));
    return true;
  };

  return { pay, user, isPending };
}
