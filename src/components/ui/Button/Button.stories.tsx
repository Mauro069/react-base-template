import type { Meta, StoryObj } from '@storybook/react';

import { Button } from './Button';

// ─── Meta ─────────────────────────────────────────────────────────────────────

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A flexible button component with multiple variants, sizes, and states.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'danger', 'ghost', 'outline'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    isLoading: { control: 'boolean' },
    disabled: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// ─── Stories ──────────────────────────────────────────────────────────────────

export const Default: Story = {
  args: {
    children: 'Button',
    variant: 'primary',
    size: 'md',
  },
};

export const Primary: Story = {
  args: { ...Default.args, variant: 'primary' },
};

export const Secondary: Story = {
  args: { ...Default.args, variant: 'secondary' },
};

export const Danger: Story = {
  args: { ...Default.args, variant: 'danger', children: 'Delete' },
};

export const Ghost: Story = {
  args: { ...Default.args, variant: 'ghost' },
};

export const Outline: Story = {
  args: { ...Default.args, variant: 'outline' },
};

export const Loading: Story = {
  args: { ...Default.args, isLoading: true, children: 'Saving...' },
};

export const Disabled: Story = {
  args: { ...Default.args, disabled: true },
};

export const Small: Story = {
  args: { ...Default.args, size: 'sm' },
};

export const Large: Story = {
  args: { ...Default.args, size: 'lg' },
};

export const FullWidth: Story = {
  args: { ...Default.args, fullWidth: true },
  parameters: { layout: 'padded' },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      {(['primary', 'secondary', 'danger', 'ghost', 'outline'] as const).map((v) => (
        <Button key={v} variant={v}>
          {v}
        </Button>
      ))}
    </div>
  ),
};
