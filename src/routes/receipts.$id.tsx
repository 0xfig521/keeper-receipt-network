import { createFileRoute, Link } from '@tanstack/react-router'
import { getReceiptById, ACTION_TYPE_LABELS } from '#/lib/keeper'
import { Badge } from '#/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import { formatTimestamp } from '#/lib/utils'
import { ArrowLeft, ExternalLink } from 'lucide-react'

export const Route = createFileRoute('/receipts/$id')({
  component: ReceiptDetail,
  loader: ({ params }) => {
    const receipt = getReceiptById(params.id)
    return { receipt }
  },
  notFoundComponent: () => (
    <div className="page-wrap flex flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-lg font-medium text-[var(--keeper-text-soft)]">
        Receipt not found
      </p>
      <Link
        to="/"
        className="mt-4 inline-flex items-center gap-1 text-sm text-keeper-600 hover:text-keeper-700"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Dashboard
      </Link>
    </div>
  ),
})

const statusVariant = {
  success: 'success' as const,
  failure: 'failure' as const,
  pending: 'pending' as const,
}

function ReceiptDetail() {
  const { receipt } = Route.useLoaderData()

  if (!receipt) return null

  return (
    <main className="page-wrap px-4 pb-12 pt-8">
      {/* Back link */}
      <Link
        to="/"
        className="rise-in mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--keeper-text-soft)] hover:text-[var(--keeper-text)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>

      {/* Header */}
      <section className="rise-in mb-6" style={{ animationDelay: '50ms' }}>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold text-[var(--keeper-text)]">
            Receipt {receipt.id}
          </h1>
          <Badge variant={statusVariant[receipt.status]}>
            <span className={`status-dot ${receipt.status} mr-1.5`} />
            {receipt.status}
          </Badge>
          <Badge variant="secondary">
            {ACTION_TYPE_LABELS[receipt.actionType]}
          </Badge>
        </div>
      </section>

      {/* Info Grid */}
      <div className="rise-in grid gap-6 lg:grid-cols-2" style={{ animationDelay: '100ms' }}>
        {/* Details */}
        <Card>
          <CardHeader>
            <CardTitle>Execution Details</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-[var(--keeper-text-soft)]">Keeper</dt>
                <dd className="font-medium">{receipt.keeperId}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--keeper-text-soft)]">Vault</dt>
                <dd className="font-medium">{receipt.vaultId}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--keeper-text-soft)]">Market</dt>
                <dd className="font-medium">{receipt.marketId}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--keeper-text-soft)]">Block</dt>
                <dd className="font-mono text-xs">{receipt.blockNumber.toLocaleString()}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--keeper-text-soft)]">Gas Used</dt>
                <dd className="font-medium">{receipt.gasUsed.toLocaleString()}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--keeper-text-soft)]">Executed At</dt>
                <dd className="font-medium text-xs">
                  {formatTimestamp(receipt.executedAt)}
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        {/* Trigger & Input */}
        <Card>
          <CardHeader>
            <CardTitle>Trigger & Input</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <p className="mb-1 text-xs font-medium text-[var(--keeper-text-soft)]">
                Trigger Condition
              </p>
              <p className="text-sm">{receipt.triggerCondition}</p>
            </div>
            <div>
              <p className="mb-1 text-xs font-medium text-[var(--keeper-text-soft)]">
                Input Parameters
              </p>
              <pre className="overflow-x-auto rounded-lg bg-slate-50 p-3 font-mono text-xs">
                {JSON.stringify(receipt.input, null, 2)}
              </pre>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Result */}
      <div className="rise-in mt-6 grid gap-6 lg:grid-cols-2" style={{ animationDelay: '150ms' }}>
        <Card>
          <CardHeader>
            <CardTitle>Result</CardTitle>
          </CardHeader>
          <CardContent>
            {Object.keys(receipt.result).length > 0 ? (
              <pre className="overflow-x-auto rounded-lg bg-slate-50 p-3 font-mono text-xs">
                {JSON.stringify(receipt.result, null, 2)}
              </pre>
            ) : (
              <p className="text-sm text-[var(--keeper-text-soft)]">
                {receipt.status === 'pending'
                  ? 'Awaiting execution result...'
                  : 'No result data'}
              </p>
            )}
          </CardContent>
        </Card>

        {receipt.error && (
          <Card>
            <CardHeader>
              <CardTitle className="text-red-600">Error</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="overflow-x-auto rounded-lg bg-red-50 p-3 font-mono text-xs text-red-700">
                {receipt.error}
              </pre>
            </CardContent>
          </Card>
        )}

        {/* Walrus & Tx */}
        <Card>
          <CardHeader>
            <CardTitle>Proof & Storage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              <div>
                <p className="mb-1 text-xs font-medium text-[var(--keeper-text-soft)]">
                  Transaction Digest
                </p>
                <code className="break-all text-xs">{receipt.txDigest}</code>
              </div>
              <div>
                <p className="mb-1 text-xs font-medium text-[var(--keeper-text-soft)]">
                  Walrus Blob ID
                </p>
                <div className="flex items-center gap-2">
                  <code className="break-all text-xs">{receipt.walrusBlobId}</code>
                  <a
                    href={`https://walruscan.io/blob/${receipt.walrusBlobId}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-keeper-600 hover:text-keeper-700"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
