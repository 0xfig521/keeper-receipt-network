import { useState, useMemo } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import type { ActionType, ReceiptStatus } from '#/lib/keeper'
import { getReceipts } from '#/lib/keeper'
import { ReceiptFilters } from '#/components/keeper/ReceiptFilters'
import { ReceiptList } from '#/components/keeper/ReceiptList'
import { StatsBar } from '#/components/keeper/StatsBar'
import { ClipboardCheck, ExternalLink } from 'lucide-react'

export const Route = createFileRoute('/')({ component: App })

function App() {
  const [actionFilter, setActionFilter] = useState<ActionType | 'all'>('all')
  const [statusFilter, setStatusFilter] = useState<ReceiptStatus | 'all'>('all')

  const allReceipts = useMemo(() => getReceipts(), [])

  const filteredReceipts = useMemo(() => {
    return allReceipts.filter((r) => {
      if (actionFilter !== 'all' && r.actionType !== actionFilter) return false
      if (statusFilter !== 'all' && r.status !== statusFilter) return false
      return true
    })
  }, [allReceipts, actionFilter, statusFilter])

  return (
    <main className="page-wrap px-4 pb-12 pt-8">
      {/* Hero */}
      <section className="rise-in mb-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-keeper-100">
            <ClipboardCheck className="h-5 w-5 text-keeper-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[var(--keeper-text)] sm:text-3xl">
              Keeper Receipt Network
            </h1>
            <p className="mt-1 text-sm text-[var(--keeper-text-soft)]">
              Verifiable execution receipts for DeepBook Predict keepers
            </p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-keeper-50 px-3 py-1 text-xs font-medium text-keeper-700">
            <ExternalLink className="h-3 w-3" />
            Walrus-backed receipts
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            {allReceipts.length} receipts recorded
          </span>
        </div>
      </section>

      {/* Stats */}
      <section className="rise-in mb-6" style={{ animationDelay: '80ms' }}>
        <StatsBar receipts={allReceipts} />
      </section>

      {/* Filters */}
      <section className="rise-in mb-6 flex flex-wrap items-center justify-between gap-4" style={{ animationDelay: '120ms' }}>
        <ReceiptFilters
          actionFilter={actionFilter}
          statusFilter={statusFilter}
          onActionChange={setActionFilter}
          onStatusChange={setStatusFilter}
        />
        <p className="text-sm text-[var(--keeper-text-soft)]">
          Showing {filteredReceipts.length} of {allReceipts.length} receipts
        </p>
      </section>

      {/* Receipt Grid */}
      <section>
        <ReceiptList receipts={filteredReceipts} />
      </section>
    </main>
  )
}
