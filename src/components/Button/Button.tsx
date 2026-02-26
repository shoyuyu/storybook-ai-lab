import type { ButtonHTMLAttributes } from 'react'
import styles from './Button.module.scss'

type Size = 'small' | 'medium' | 'large'
type Variant = 'primary' | 'secondary' | 'danger'
type NativeButtonProps = ButtonHTMLAttributes<HTMLButtonElement>

export interface ButtonProps {
  /** ラベルを指定します。 */
  label?: string
  /** サイズを指定します。 */
  size?: Size
  /** バリエーションを指定します。 */
  variant?: Variant
  /** 互換維持のための旧プロパティです。新規実装ではvariantを使用します。 */
  primary?: boolean
  /** 背景色を指定します。 */
  backgroundColor?: string
}

/** Primary UI component for user interaction */
export const Button = ({
  primary = false,
  variant = 'secondary',
  size = 'medium',
  backgroundColor,
  label = 'Button',
  className,
  ...props
}: ButtonProps & NativeButtonProps) => {
  const getClassName = (variant?: Variant, size?: Size, className?: string) => {
    const tmp = [styles.button]
    if (variant) tmp.push(styles[variant])
    if (size) tmp.push(styles[size])
    if (className) tmp.push(className)
    return tmp.join(' ')
  }

  const resolvedVariant: Variant =
    variant ?? (primary ? 'primary' : 'secondary')

  return (
    <button
      type="button"
      className={getClassName(resolvedVariant, size, className)}
      style={backgroundColor ? { backgroundColor } : undefined}
      {...props}
    >
      {label}
    </button>
  )
}
