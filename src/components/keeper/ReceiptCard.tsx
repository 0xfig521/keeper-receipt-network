import { useNavigate } from '@tanstack/react-router'
import { ACTION_TYPE_LABELS } from '#/lib/keeper'
import type { KeeperReceipt } from '#/lib/keeper'
import { Badge } from '#/components/ui/badge'
import { formatAddress, formatTimestamp } from '#/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'

const statusVariant = {
  success: 'success' as const,
  failure: 'failure' as const,
  pending: 'pending' as const,
}

export function ReceiptCard({ receipt }: { receipt: KeeperReceipt }) {
  const navigate = useNavigate()

  return (
    <Card
      className="rise-in cursor-pointer transition-all hover:-translate-y-0.5"
      style={{ animationDelay: '50ms' }}
      onClick={() => navigate({ to: `/receipts/${receipt.id}` })}
    >
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge variant={statusVariant[receipt.status]}>
            <span className={`status-dot ${receipt.status} mr-1.5`} />
            {receipt.status}
          </Badge>
          <Badge variant="secondary">{ACTION_TYPE_LABELS[receipt.actionType]}</Badge>
        </div>
        <span className="text-xs text-[var(--keeper-text-soft)]">
          {formatTimestamp(receipt.executedAt)}
        </span>
      </CardHeader>
      <CardContent>
        <div className="mb-2">
          <CardTitle className="text-base">{receipt.marketId}</CardTitle>
          <p className="mt-1 text-sm text-[var(--keeper-text-soft)] line-clamp-2">
            {receipt.triggerCondition}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--keeper-text-soft)]">
          <span>Keeper: {receipt.keeperId}</span>
          <span>Vault: {receipt.vaultId}</span>
          <span>Gas: {receipt.gasUsed.toLocaleString()}</span>
          {receipt.walrusBlobId && (
            <span title={receipt.walrusBlobId}>
              Blob: {formatAddress(receipt.walrusBlobId)}
            </span>
          )}
        </div>
        {receipt.error && (
          <p className="mt-2 text-xs text-red-600 line-clamp-1">{receipt.error}</p>
        )}
      </CardContent>
    </Card>
  )
}
