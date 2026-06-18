import type { KeeperReceipt } from '#/lib/keeper'

export function StatsBar({ receipts }: { receipts: KeeperReceipt[] }) {
  const total = receipts.length
  const success = receipts.filter((r) => r.status === 'success').length
  const failure = receipts.filter((r) => r.status === 'failure').length
  const totalGas = receipts.reduce((s, r) => s + r.gasUsed, 0)

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {[
        { label: 'Total Receipts', value: total, color: '' },
        { label: 'Successful', value: success, color: 'text-emerald-600' },
        { label: 'Failed', value: failure, color: 'text-red-600' },
        { label: 'Total Gas', value: totalGas.toLocaleString(), color: '' },
      ].map((stat) => (
        <div key={stat.label} className="glass-panel flex flex-col items-center py-4">
          <span className={`text-2xl font-bold ${stat.color || 'text-[var(--keeper-text)]'}`}>
            {stat.value}
          </span>
          <span className="mt-0.5 text-xs text-[var(--keeper-text-soft)]">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  )
}
