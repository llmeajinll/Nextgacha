'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useAtom } from 'jotai';
import { ChevronRight } from 'pixelarticons/react';
import { toastAtom, type ToastTone } from '@/shared/model/store';
import { CapsuleIcon } from '../Capsule/Capsule';
import * as s from './toast.css';

// 캡슐 색 (Capsule tint 번호): 파랑 · 노랑 · 분홍
const TINT: Record<ToastTone, number> = { info: 4, max: 0, block: 1 };

// 디자인 "Toast 정리". 루트 layout에 하나만 둔다. 띄우기는 useToast().showToast
export default function Toast() {
  const [toast, setToast] = useAtom(toastAtom);

  // 새 알림이 오면(id가 바뀌면) 시계를 다시 잰다
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(t);
  }, [toast, setToast]);

  if (!toast) return null;
  return (
    <div key={toast.id} className={s.wrap}>
      <div role='status' className={s.border}>
        <div className={s.body}>
          <CapsuleIcon tint={TINT[toast.tone]} state='owned' size={18} />
          <span className={s.text}>{toast.message}</span>
          {toast.action && (
            <Link href={toast.action.href} className={s.action} onClick={() => setToast(null)}>
              {toast.action.label}
              <ChevronRight width={14} height={14} aria-hidden />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
