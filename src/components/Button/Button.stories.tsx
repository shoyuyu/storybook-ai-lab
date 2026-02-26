import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'
import ButtonDocument from './Button.mdx'

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'padded',
    componentsSubtitle: '',
    docs: {
      page: ButtonDocument,
      codePanel: true,
      description: {
        component: 'Buttonは、ユーザー操作を実行するための基本ボタンです。',
      },
    },
  },
  argTypes: {
    variant: {
      table: {
        category: 'variant',
      },
      control: { type: 'radio' },
      options: ['primary', 'secondary', 'danger'],
    },
    primary: {
      table: {
        category: 'variant',
      },
    },
    size: {
      table: {
        category: 'size',
      },
      control: { type: 'radio' },
      options: ['small', 'medium', 'large'],
    },
    backgroundColor: {
      table: {
        category: 'style',
      },
      control: { type: 'color' },
    },
    label: {
      table: {
        category: 'text',
      },
    },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Primary: Story = {
  args: {
    variant: 'primary',
  },
}

export const Secondary: Story = {
  args: {
    variant: 'secondary',
  },
}

export const Danger: Story = {
  args: {
    variant: 'danger',
  },
}

export const Large: Story = {
  args: {
    size: 'large',
  },
}

export const Small: Story = {
  args: {
    size: 'small',
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}
