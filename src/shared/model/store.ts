import { atom } from 'jotai';

export type ModalState = {
  isOpen: boolean;
  message: string;
  onClickCheck?: () => void;
  onClickCancel?: () => void;
  onClickClose?: () => void;
};

export const modalAtom = atom<ModalState>({
  isOpen: false,
  message: 'test',
  onClickCheck: () => {},
  onClickCancel: () => {},
  onClickClose: () => {},
});

// 잠깐 떴다 사라지는 알림 (shared/ui/Toast). tone은 캡슐 색: info 파랑(완료·진행) · max 노랑(최대 수량) · block 분홍(더 못 함)
export type ToastTone = 'info' | 'max' | 'block';
export type ToastState = { id: number; message: string; tone: ToastTone; action?: { href: string; label: string } };
export const toastAtom = atom<ToastState | null>(null);
