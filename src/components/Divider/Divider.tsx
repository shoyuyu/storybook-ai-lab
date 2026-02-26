import styles from './Divider.module.scss'

type Size = 'small' | 'medium' | 'large'

type Style = 'solid' | 'dashed'

export interface DividerProps {
  /** サイズを指定します。 */
  size?: Size
  /** スタイルを指定します。 */
  style?: Style
}

export const Divider = ({ size = 'medium', style = 'solid' }: DividerProps) => {
  const getClassName = (size?: Size, style?: Style) => {
    const tmp = [styles['ds-divider']]
    if (size) tmp.push(styles[size])
    if (style) tmp.push(styles[style])
    return tmp.join(' ')
  }

  return <hr className={getClassName(size, style)} />
}
