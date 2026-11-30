import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CapsuleIcon, CapsuleGauge, CapsuleDot } from '@/shared/ui/Capsule/Capsule';

const meta = {
  title: 'shared/Capsule',
  component: CapsuleIcon,
  args: { tint: 0, state: 'item', size: 40 },
} satisfies Meta<typeof CapsuleIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Icon: Story = {};
// 1인 한도 5칸: 가진 2 · 고른 1 · 빈 2
export const Gauge: Story = { render: () => <CapsuleGauge tint={2} owned={2} picking={1} /> };
export const Dot: Story = { render: () => <CapsuleDot tint={1} /> };
