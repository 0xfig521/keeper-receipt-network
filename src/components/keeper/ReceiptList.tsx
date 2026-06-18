import type { KeeperReceipt } from '#/lib/keeper'
import { ReceiptCard } from './ReceiptCard'

interface ReceiptListProps {
  receipts: KeeperReceipt[]
}

export function ReceiptList({ receipts }: ReceiptListProps) {
  if (receipts.length === 0) {
    return (
      <div className="glass-panel flex flex-col items-center justify-center py-16 text-center">
        <p className="text-lg font-medium text-[var(--keeper-text-soft)]">
          No receipts found
        </p>
        <p className="mt-1 text-sm text-[var(--keeper-text-soft)]">
          Try changing the filter criteria
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {receipts.map((receipt) => (
        <ReceiptCard key={receipt.id} receipt={receipt} />
      ))}
    </div>
  )
}
