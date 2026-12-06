import { atomWithQuery } from 'jotai-tanstack-query';

export const userInfoAtom = atomWithQuery<{
  email: string;
  nickname: string;
  address: string;
  point: number;
  image: string;
} | null>(() => ({
  queryKey: ['userInfo'],
  queryFn: async () => {
    const res = await fetch('/api/getUser');

    if (!res.ok) throw new Error('유저 정보를 가져오지 못했습니다.');

    const data = await res.json();
    // 비로그인이면 /api/getUser가 빈 사용자(email '')를 ok:false로 돌려준다 → null로 바꿔 "로그인 안 함"을 한 값으로 판단하게 한다
    return data.ok ? data.result : null;
  },
  staleTime: 1000 * 60 * 10,
}));
