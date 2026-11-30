'use client';

import React from 'react';
import { Range } from '@/shared/ui';
import { contentStyle, specTile } from './labeltitle.css';
import { labelVariant, contentVariant } from '@/styles/variants.css';

type Props = {
  label: string;
  content: string | React.ReactNode;
  // spec: 연한 파란 칸 안에 픽셀 라벨 + 값 (상품 상세 LINEUP · MAKER …)
  status?: keyof typeof labelVariant;
};

export default function LabelTitle({ label, content, status }: Props) {
  const spec = status === 'spec';
  return (
    <Range preset={spec ? 'left' : undefined} className={spec ? specTile : undefined}>
      <div className={labelVariant[status ?? 'small']}>{label}</div>
      <div className={`${contentVariant[status ?? 'small']} ${contentStyle}`}>
        {content}
      </div>
    </Range>
  );
}
