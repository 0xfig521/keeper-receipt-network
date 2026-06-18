import type { ActionType, ReceiptStatus } from '#/lib/keeper'
import { ACTION_TYPE_LABELS, getActionTypes } from '#/lib/keeper'

interface ReceiptFiltersProps {
  actionFilter: ActionType | 'all'
  statusFilter: ReceiptStatus | 'all'
  onActionChange: (v: ActionType | 'all') => void
  onStatusChange: (v: ReceiptStatus | 'all') => void
}

export function ReceiptFilters({
  actionFilter,
  statusFilter,
  onActionChange,
  onStatusChange,
}: ReceiptFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <div className="flex items-center gap-2">
        <label className="text-sm font-medium text-[var(--keeper-text-soft)]">
          Action
        </label>
        <select
          value={actionFilter}
          onChange={(e) => onActionChange(e.target.value as ActionType | 'all')}
          className="rounded-lg border border-[var(--keeper-line)] bg-white px-3 py-1.5 text-sm text-[var(--keeper-text)] outline-none focus:border-keeper-400"
        >
          <option value="all">All Actions</option>
          {getActionTypes().map((t) => (
            <option key={t} value={t}>
              {ACTION_TYPE_LABELS[t]}
            </option>
          ))}
        </select>
      </div>
      <div className="flex items-center gap-2">
        <label className="text-sm font-medium text-[var(--keeper-text-soft)]">
          Status
        </label>
        <select
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value as ReceiptStatus | 'all')}
          className="rounded-lg border border-[var(--keeper-line)] bg-white px-3 py-1.5 text-sm text-[var(--keeper-text)] outline-none focus:border-keeper-400"
        >
          <option value="all">All Status</option>
          <option value="success">Success</option>
          <option value="failure">Failure</option>
          <option value="pending">Pending</option>
        </select>
      </div>
    </div>
  )
}
