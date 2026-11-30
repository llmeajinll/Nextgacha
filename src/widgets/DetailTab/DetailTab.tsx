'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import useSplitRoute from '@/shared/hooks/useSplitRoute';
import { tabs, tab } from './detailtab.css';

const TABS = [
  ['info', 'INFO'],
  ['qna', 'Q&A'],
  ['review', 'REVIEW'],
] as const;

// 상품 상세 밑줄 탭 (디자인 "탭 정리" B)
export default function DetailTab() {
  const router = useRouter();
  const { route } = useSplitRoute();

  return (
    <div role='group' aria-label='상세 탭' className={tabs}>
      {TABS.map(([key, label]) => (
        <button
          key={key}
          type='button'
          className={tab}
          aria-pressed={route[1] === key}
          onClick={() => router.replace(`/${route[0]}/${key}`)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
