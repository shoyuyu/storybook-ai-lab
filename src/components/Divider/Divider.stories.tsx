import type { Meta, StoryObj } from '@storybook/react-vite'
import { Divider } from './Divider'
import DividerDocument from './Divider.mdx'

const meta = {
  title: 'Components/Divider',
  component: Divider,
  parameters: {
    layout: 'padded',
    componentsSubtitle: '',
    docs: {
      page: DividerDocument,
      codePanel: true,
      description: {
        component:
          'Dividerは、セクションやコンテンツ間に配置する視覚的な区切りです。',
      },
    },
  },
  //tags: ['autodocs'],
  argTypes: {
    size: {
      table: {
        category: 'size',
      },
      control: { type: 'radio' },
    },
    style: {
      table: {
        category: 'style',
      },
      control: { type: 'radio' },
    },
  },
} satisfies Meta<typeof Divider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Small: Story = {
  args: {
    size: 'small',
  },
}

export const Normal: Story = {
  args: {
    size: 'medium',
  },
}

export const Large: Story = {
  args: {
    size: 'large',
  },
}
