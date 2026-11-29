import { cn } from '@/utils/helpers'

export default function Tag({ children, className = '' }) {
  return <span className={cn('pill', className)}>{children}</span>
}
