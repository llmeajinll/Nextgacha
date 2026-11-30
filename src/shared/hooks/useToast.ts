import { useSetAtom } from 'jotai';
import { toastAtom, type ToastState } from '@/shared/model/store';

// 한 번에 하나만: 새로 띄우면 이전 것을 바꾼다. 3.5초 뒤 저절로 닫힘 (Toast)
export default function useToast() {
  const setToast = useSetAtom(toastAtom);
  const showToast = (message: string, opts?: Partial<Pick<ToastState, 'tone' | 'action'>>) =>
    setToast({ id: Date.now(), message, tone: opts?.tone ?? 'info', action: opts?.action });
  return { showToast, hideToast: () => setToast(null) };
}
