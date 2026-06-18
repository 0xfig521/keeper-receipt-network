export type ActionType = 'settled_redeem' | 'auto_renewal' | 'oracle_monitor'

export type ReceiptStatus = 'success' | 'failure' | 'pending'

export interface KeeperReceipt {
  id: string
  actionType: ActionType
  keeperId: string
  vaultId: string
  marketId: string
  triggerCondition: string
  input: Record<string, string>
  executedAt: number
  txDigest: string
  status: ReceiptStatus
  result: Record<string, string>
  error?: string
  walrusBlobId: string
  gasUsed: number
  blockNumber: number
}

export const ACTION_TYPE_LABELS: Record<ActionType, string> = {
  settled_redeem: 'Settled Redeem',
  auto_renewal: 'Auto Renewal',
  oracle_monitor: 'Oracle Monitor',
}

export const ACTION_TYPE_DESCRIPTIONS: Record<ActionType, string> = {
  settled_redeem:
    'Keeper detects a settled Prediction market and triggers automated redemption to return funds to users.',
  auto_renewal:
    'Keeper monitors expiring positions and renews them for the next epoch when conditions are favorable.',
  oracle_monitor:
    'Keeper checks oracle price feeds for discrepancies and alerts when price deviates beyond threshold.',
}

// ponytail: static mock data for MVP -- replace with real Walrus/Sui data when testnet integration is ready
// Real on-chain transaction from contract publish: keeper-receipt-network
export const REAL_PUBLISH_DIGEST = 'FFFqvHcovxL57orfGHBdamm1wzsee7VanRTKE6GpKAQw'
// Testnet interaction limited: enum args not supported via CLI/SDK in Sui v1.73.
// Use create_receipt via TypeScript SDK with proper BCS serialization once Sui fix is upstream.
export const TXN_LIMITATION = 'Sui enum arg resolution fails with InvalidUsageOfPureArg for custom enums'

export const MOCK_RECEIPTS: KeeperReceipt[] = [
  {
    id: 'rec-001',
    actionType: 'settled_redeem',
    keeperId: 'keeper-alice-01',
    vaultId: 'vault-deep-001',
    marketId: 'market-btc-0425',
    triggerCondition: 'Market settlement detected at epoch 1245',
    input: { marketId: 'market-btc-0425', epoch: '1245', minRedeemAmount: '100' },
    executedAt: Date.now() - 3600000 * 2,
    txDigest: '0xabcd1234efgh5678ijkl9012mnop3456qrst7890uvwx',
    status: 'success',
    result: { redeemedAmount: '1250.50', userCount: '8', txFee: '0.01' },
    walrusBlobId: 'blob-abc-001-x9f8g7',
    gasUsed: 1250000,
    blockNumber: 45230001,
  },
  {
    id: 'rec-002',
    actionType: 'settled_redeem',
    keeperId: 'keeper-alice-01',
    vaultId: 'vault-deep-001',
    marketId: 'market-eth-0425',
    triggerCondition: 'Market settlement detected at epoch 1246',
    input: { marketId: 'market-eth-0425', epoch: '1246', minRedeemAmount: '50' },
    executedAt: Date.now() - 3600000 * 5,
    txDigest: '0xbcde2345fghi6789jklm0123nopq4567rstu8901vwxy',
    status: 'success',
    result: { redeemedAmount: '3400.75', userCount: '12', txFee: '0.015' },
    walrusBlobId: 'blob-bcd-002-y0e9d8',
    gasUsed: 980000,
    blockNumber: 45231000,
  },
  {
    id: 'rec-003',
    actionType: 'auto_renewal',
    keeperId: 'keeper-bob-02',
    vaultId: 'vault-deep-002',
    marketId: 'market-sui-0425',
    triggerCondition: 'Position expiry within 100 blocks at epoch 1247',
    input: { marketId: 'market-sui-0425', positionId: 'pos-887', expiryBlock: '45240000' },
    executedAt: Date.now() - 3600000 * 8,
    txDigest: '0xcdef3456ghij7890klmn1234opqr5678stuv9012wxyz',
    status: 'success',
    result: { renewedEpoch: '1248', newExpiry: '45280000', premium: '25.00' },
    walrusBlobId: 'blob-cde-003-z1h0i9',
    gasUsed: 1520000,
    blockNumber: 45232000,
  },
  {
    id: 'rec-004',
    actionType: 'auto_renewal',
    keeperId: 'keeper-bob-02',
    vaultId: 'vault-deep-002',
    marketId: 'market-apt-0425',
    triggerCondition: 'Position expiry within 100 blocks at epoch 1247',
    input: { marketId: 'market-apt-0425', positionId: 'pos-223', expiryBlock: '45240100' },
    executedAt: Date.now() - 3600000 * 12,
    txDigest: '0xdefg4567hijk8901lmno2345pqrs6789tuvw0123xyza',
    status: 'failure',
    result: {},
    error: 'Insufficient vault balance for renewal premium. Required: 50 MIN, available: 32 MIN',
    walrusBlobId: 'blob-def-004-a2j1k0',
    gasUsed: 420000,
    blockNumber: 45233000,
  },
  {
    id: 'rec-005',
    actionType: 'oracle_monitor',
    keeperId: 'keeper-charlie-03',
    vaultId: 'vault-deep-003',
    marketId: 'market-btc-0425',
    triggerCondition: 'BTC price deviation > 2% across oracles',
    input: { marketId: 'market-btc-0425', oracleA: '84500', oracleB: '82300', threshold: '2.0' },
    executedAt: Date.now() - 3600000 * 18,
    txDigest: '0xefgh5678ijkl9012mnop3456qrst7890uvwx1234yzab',
    status: 'success',
    result: { deviation: '2.67%', alertSent: 'true', resolvedBlock: '45235000' },
    walrusBlobId: 'blob-efg-005-b3k2l1',
    gasUsed: 680000,
    blockNumber: 45234000,
  },
  {
    id: 'rec-006',
    actionType: 'oracle_monitor',
    keeperId: 'keeper-charlie-03',
    vaultId: 'vault-deep-003',
    marketId: 'market-eth-0425',
    triggerCondition: 'ETH price deviation > 1.5% across oracles',
    input: { marketId: 'market-eth-0425', oracleA: '2180', oracleB: '2210', threshold: '1.5' },
    executedAt: Date.now() - 7200000 * 14,
    txDigest: '0xfghi6789jklm0123nopq4567rstu8901vwxy2345zabc',
    status: 'success',
    result: { deviation: '1.37%', alertSent: 'false', note: 'within acceptable range' },
    walrusBlobId: 'blob-fgh-006-c4l3m2',
    gasUsed: 520000,
    blockNumber: 45235000,
  },
  {
    id: 'rec-007',
    actionType: 'settled_redeem',
    keeperId: 'keeper-alice-01',
    vaultId: 'vault-deep-001',
    marketId: 'market-sol-0425',
    triggerCondition: 'Market settlement detected at epoch 1249',
    input: { marketId: 'market-sol-0425', epoch: '1249', minRedeemAmount: '200' },
    executedAt: Date.now() - 86400000 * 1,
    txDigest: '0xghij7890klmn1234opqr5678stuv9012wxyz3456abcd',
    status: 'pending',
    result: {},
    walrusBlobId: 'blob-ghi-007-d5m4n3',
    gasUsed: 0,
    blockNumber: 45236000,
  },
  {
    id: 'rec-008',
    actionType: 'auto_renewal',
    keeperId: 'keeper-dave-04',
    vaultId: 'vault-deep-004',
    marketId: 'market-usdc-0425',
    triggerCondition: 'Position expiry within 50 blocks at epoch 1250',
    input: { marketId: 'market-usdc-0425', positionId: 'pos-445', expiryBlock: '45245000' },
    executedAt: Date.now() - 86400000 * 2,
    txDigest: '0xhijk8901lmno2345pqrs6789tuvw0123xyza4567bcde',
    status: 'success',
    result: { renewedEpoch: '1251', newExpiry: '45290000', premium: '10.00' },
    walrusBlobId: 'blob-hij-008-e6n5o4',
    gasUsed: 1340000,
    blockNumber: 45237000,
  },
  {
    id: 'rec-009',
    actionType: 'oracle_monitor',
    keeperId: 'keeper-dave-04',
    vaultId: 'vault-deep-004',
    marketId: 'market-sui-0425',
    triggerCondition: 'SUI price deviation > 3% across oracles',
    input: { marketId: 'market-sui-0425', oracleA: '1.85', oracleB: '1.78', threshold: '3.0' },
    executedAt: Date.now() - 86400000 * 3,
    txDigest: '0xijkl9012mnop3456qrst7890uvwx1234yzab5678cdef',
    status: 'failure',
    result: {},
    error: 'Oracle B endpoint unreachable after 3 retries. Circuit breaker engaged.',
    walrusBlobId: 'blob-ijk-009-f7o6p5',
    gasUsed: 310000,
    blockNumber: 45238000,
  },
  {
    id: 'rec-010',
    actionType: 'settled_redeem',
    keeperId: 'keeper-alice-01',
    vaultId: 'vault-deep-001',
    marketId: 'market-arb-0425',
    triggerCondition: 'Market settlement detected at epoch 1251',
    input: { marketId: 'market-arb-0425', epoch: '1251', minRedeemAmount: '75' },
    executedAt: Date.now() - 86400000 * 4,
    txDigest: '0xjklm0123nopq4567rstu8901vwxy2345zabc6789defg',
    status: 'success',
    result: { redeemedAmount: '890.25', userCount: '5', txFee: '0.008' },
    walrusBlobId: 'blob-jkl-010-g8p7q6',
    gasUsed: 1100000,
    blockNumber: 45239000,
  },
  {
    id: 'rec-011',
    actionType: 'auto_renewal',
    keeperId: 'keeper-bob-02',
    vaultId: 'vault-deep-002',
    marketId: 'market-btc-0425',
    triggerCondition: 'Position expiry within 75 blocks at epoch 1252',
    input: { marketId: 'market-btc-0425', positionId: 'pos-556', expiryBlock: '45250000' },
    executedAt: Date.now() - 86400000 * 5,
    txDigest: '0xklmn1234opqr5678stuv9012wxyz3456abcd7890efgh',
    status: 'success',
    result: { renewedEpoch: '1253', newExpiry: '45300000', premium: '35.00' },
    walrusBlobId: 'blob-klm-011-h9q8r7',
    gasUsed: 1480000,
    blockNumber: 45240000,
  },
  {
    id: 'rec-012',
    actionType: 'oracle_monitor',
    keeperId: 'keeper-charlie-03',
    vaultId: 'vault-deep-003',
    marketId: 'market-apt-0425',
    triggerCondition: 'APT price deviation > 2.5% across oracles',
    input: { marketId: 'market-apt-0425', oracleA: '12.40', oracleB: '12.05', threshold: '2.5' },
    executedAt: Date.now() - 86400000 * 6,
    txDigest: '0xlmnop2345qrst6789uvwx9012yzab3456cdef7890ghij',
    status: 'success',
    result: { deviation: '2.81%', alertSent: 'true', resolvedBlock: '45241000' },
    walrusBlobId: 'blob-lmn-012-i0r9s8',
    gasUsed: 610000,
    blockNumber: 45241000,
  },
]

export function getReceipts() {
  return MOCK_RECEIPTS
}

export function getReceiptById(id: string) {
  return MOCK_RECEIPTS.find((r) => r.id === id)
}

export function getActionTypes(): ActionType[] {
  return ['settled_redeem', 'auto_renewal', 'oracle_monitor']
}

// ponytail: Walrus publish simulation -- replace with real Walrus HTTP PUT when testnet is available
export function simulateWalrusUpload(receiptId: string): Promise<string> {
  const blobId = `walrus-blob-${receiptId}-${Date.now().toString(36)}`
  return new Promise((resolve) =>
    setTimeout(() => resolve(blobId), 500)
  )
}
