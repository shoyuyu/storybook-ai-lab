import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import styles from './Heading.module.scss'

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
type HeadingSize = 'xl' | 'lg' | 'md' | 'sm' | 'xs'
type HeadingVariant = 'default' | 'muted' | 'accent'

type HeadingNativeProps = ComponentPropsWithoutRef<'h2'>

export interface HeadingProps extends Omit<
  HeadingNativeProps,
  'children' | 'className'
> {
  /** 見出しに表示する内容を指定します。 */
  children: ReactNode
  /** 見出しレベル（h1〜h6）を指定します。 */
  as?: HeadingTag
  /** サイズを指定します。 */
  size?: HeadingSize
  /** バリエーションを指定します。 */
  variant?: HeadingVariant
  /** クラス名を指定します。 */
  className?: string
}

export const Heading = ({
  children,
  as = 'h2',
  size = 'md',
  variant = 'default',
  className,
  ...rest
}: HeadingProps) => {
  const Tag = as
  const classNames = [styles.base, styles[size], styles[variant], className]

  return (
    <Tag className={classNames.join(' ')} {...rest}>
      {children}
    </Tag>
  )
}
