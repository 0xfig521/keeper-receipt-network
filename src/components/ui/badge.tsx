import { type VariantProps, cva } from 'class-variance-authority'
import { cn } from '#/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-keeper-100 text-keeper-800',
        success: 'border-transparent bg-emerald-100 text-emerald-800',
        failure: 'border-transparent bg-red-100 text-red-800',
        pending: 'border-transparent bg-amber-100 text-amber-800',
        secondary: 'border-transparent bg-slate-100 text-slate-700',
        outline: 'border border-keeper-line text-keeper-text-soft',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}
