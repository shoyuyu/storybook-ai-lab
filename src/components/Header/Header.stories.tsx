import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Header } from './Header'
import HeaderDocument from './Header.mdx'

const meta = {
  title: 'Components/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
    componentsSubtitle: '',
    docs: {
      page: HeaderDocument,
      codePanel: true,
      description: {
        component:
          'Headerは、ユーザー状態に応じて操作導線を切り替えるヘッダーです。',
      },
    },
  },
  args: {
    onLogin: fn(),
    onLogout: fn(),
    onCreateAccount: fn(),
  },
} satisfies Meta<typeof Header>

export default meta
type Story = StoryObj<typeof meta>

export const LoggedOut: Story = {}

export const LoggedIn: Story = {
  args: {
    user: {
      name: 'Jane Doe',
    },
  },
}
