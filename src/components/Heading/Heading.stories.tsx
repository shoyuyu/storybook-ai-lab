import { createElement } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Heading } from './Heading'
import HeadingDocument from './Heading.mdx'

const sizeOptions = ['xl', 'lg', 'md', 'sm', 'xs'] as const
const variantOptions = ['default', 'muted', 'accent'] as const
const asOptions = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const

const meta = {
  title: 'Components/Heading',
  component: Heading,
  parameters: {
    layout: 'padded',
    componentsSubtitle: '',
    docs: {
      page: HeadingDocument,
      codePanel: true,
      description: {
        component:
          'Heading は、コンテンツ間のセクションの見出しとして使用する部品です。',
      },
    },
  },
  args: {
    children: 'Heading',
    as: 'h2',
    size: 'md',
    variant: 'default',
  },
  argTypes: {
    children: {
      table: {
        category: 'text',
      },
      control: { type: 'text' },
    },
    className: {
      table: {
        category: 'options',
      },
      control: { type: 'text' },
    },
    size: {
      table: {
        category: 'size',
      },
      control: { type: 'radio' },
      options: sizeOptions,
    },
    variant: {
      table: {
        category: 'variant',
      },
      control: { type: 'radio' },
      options: variantOptions,
    },
    as: {
      table: {
        category: 'heading level',
      },
      control: { type: 'radio' },
      options: asOptions,
    },
  },
} satisfies Meta<typeof Heading>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Sizes: Story = {
  render: (args) =>
    createElement(
      'div',
      { style: { display: 'grid', gap: '0.75rem' } },
      ...sizeOptions.map((size) =>
        createElement(
          Heading,
          {
            ...args,
            key: size,
            size,
          },
          `size: ${size}`,
        ),
      ),
    ),
}

export const Variants: Story = {
  render: (args) =>
    createElement(
      'div',
      { style: { display: 'grid', gap: '0.75rem' } },
      ...variantOptions.map((variant) =>
        createElement(
          Heading,
          {
            ...args,
            key: variant,
            variant,
          },
          `variant: ${variant}`,
        ),
      ),
    ),
}

export const Semantic: Story = {
  render: (args) =>
    createElement(
      'div',
      { style: { display: 'grid', gap: '0.75rem' } },
      ...asOptions.map((as) =>
        createElement(
          Heading,
          {
            ...args,
            key: as,
            as,
          },
          `as: ${as}`,
        ),
      ),
    ),
}
