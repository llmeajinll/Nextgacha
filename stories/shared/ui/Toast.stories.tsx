import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Toast from '@/shared/ui/Toast/Toast';
import { useToast } from '@/shared/hooks';

// 버튼을 누르면 화면 아래(모바일은 위)에 3.5초 동안 뜬다
function Demo() {
  const { showToast } = useToast();
  return (
    <>
      <button onClick={() => showToast('장바구니에 담았어요.', { action: { href: '/mypage/cart', label: 'CART' } })}>담기</button>
      <button onClick={() => showToast('하시비라 이노스케 — 최대 5개까지 담았어요', { tone: 'max' })}>최대</button>
      <button onClick={() => showToast('카마도 네즈코 — 최대 5개를 다 채워서 더 담을 수 없어요.', { tone: 'block' })}>막힘</button>
      <Toast />
    </>
  );
}

const meta = { title: 'shared/Toast', component: Demo } satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
