'use client';
import { createPortal } from 'react-dom';
import { useIsClient } from '@/shared/hooks';

export default function ModalPortal({
  children,
}: {
  children: React.ReactNode;
}) {
  const mounted = useIsClient();

  if (!mounted) return null;

  // #modal-root를 두는 layout이 없어서 body로 (없는 요소를 넘기면 "Target container is not a DOM element"로 깨짐)
  return createPortal(children, document.getElementById('modal-root') ?? document.body);
}
