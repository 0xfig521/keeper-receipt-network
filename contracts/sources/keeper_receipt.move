/// Keeper Receipt Network
/// Verifiable execution receipts for DeepBook Predict keepers.
///
/// Each receipt captures: who (keeper), what (action), when (epoch/block),
/// trigger condition, input, result, error, and a Walrus blob reference for
/// full off-chain evidence storage.
module keeper_receipt::keeper_receipt;

use std::string::{Self, String};
use sui::object::{Self, UID};
use sui::tx_context::{Self, TxContext};
use sui::transfer;

// ─── Action Types ─────────────────────────────────────────────────

/// The three keeper action categories tracked by this network.
public enum ActionType has copy, drop, store {
    /// Automated redemption of settled Prediction market positions
    SettledRedeem,
    /// Renewal of expiring positions for the next epoch
    AutoRenewal,
    /// Oracle price feed deviation monitoring and alerting
    OracleMonitor,
}

// ─── Status ────────────────────────────────────────────────────────

public enum ReceiptStatus has copy, drop, store {
    Success,
    Failure,
    Pending,
}

// ─── Receipt Struct ────────────────────────────────────────────────

/// A single keeper execution receipt.
///
/// Stored as a Sui object so that it can be queried on-chain and
/// anchored to a Walrus blob for full evidence.
public struct KeeperReceipt has key, store {
    id: UID,
    /// Unique receipt identifier (e.g. "rec-001")
    receipt_id: String,
    /// Which keeper executed this action
    keeper_id: String,
    /// Which vault was the target
    vault_id: String,
    /// Which market was being operated on
    market_id: String,
    /// What kind of action was performed
    action_type: ActionType,
    /// Outcome status
    status: ReceiptStatus,
    /// Human-readable condition that triggered this action
    trigger_condition: String,
    /// JSON-stringified input params
    input_json: String,
    /// JSON-stringified result data
    result_json: String,
    /// Optional error message (empty if success)
    error_message: String,
    /// Sui transaction digest of the keeper action
    tx_digest: String,
    /// Walrus blob ID containing full receipt evidence
    walrus_blob_id: String,
    /// Epoch when this receipt was created
    epoch: u64,
    /// Block number when this receipt was created
    block_number: u64,
    /// Gas used for the keeper action (not the receipt creation)
    gas_used: u64,
    /// Timestamp of receipt creation (milliseconds)
    created_at_ms: u64,
}

// ─── Admin / Package ────────────────────────────────────────────────

/// Singleton marker to control who can create receipts.
/// In MVP, any caller can create; upgrade to capability-gated in production.
public struct KeeperAdmin has key {
    id: UID,
}

// ─── Public Functions ──────────────────────────────────────────────

/// Create a new keeper execution receipt.
/// Anyone can create receipts in MVP. Admin capability is reserved for future access control.
public fun create_receipt(
    receipt_id: String,
    keeper_id: String,
    vault_id: String,
    market_id: String,
    action_type: ActionType,
    status: ReceiptStatus,
    trigger_condition: String,
    input_json: String,
    result_json: String,
    error_message: String,
    tx_digest: String,
    walrus_blob_id: String,
    epoch: u64,
    block_number: u64,
    gas_used: u64,
    ctx: &mut TxContext,
): KeeperReceipt {
    KeeperReceipt {
        id: object::new(ctx),
        receipt_id,
        keeper_id,
        vault_id,
        market_id,
        action_type,
        status,
        trigger_condition,
        input_json,
        result_json,
        error_message,
        tx_digest,
        walrus_blob_id,
        epoch,
        block_number,
        gas_used,
        created_at_ms: tx_context::epoch_timestamp_ms(ctx),
    }
}

/// Publish a receipt as a shared object so anyone can query it.
public fun share_receipt(receipt: KeeperReceipt) {
    transfer::share_object(receipt);
}

/// Transfer receipt to a specific keeper/admin.
public fun transfer_receipt(receipt: KeeperReceipt, recipient: address) {
    transfer::public_transfer(receipt, recipient);
}

/// Update the Walrus blob ID on an existing receipt (for re-upload).
public fun update_walrus_blob(
    receipt: &mut KeeperReceipt,
    new_blob_id: String,
) {
    receipt.walrus_blob_id = new_blob_id;
}

/// Mark a pending receipt as success with result data.
public fun resolve_success(
    receipt: &mut KeeperReceipt,
    result_json: String,
    tx_digest: String,
    gas_used: u64,
) {
    receipt.status = ReceiptStatus::Success;
    receipt.result_json = result_json;
    receipt.tx_digest = tx_digest;
    receipt.gas_used = gas_used;
}

/// Mark a pending/failed receipt with error details.
public fun resolve_failure(
    receipt: &mut KeeperReceipt,
    error_message: String,
    block_number: u64,
) {
    receipt.status = ReceiptStatus::Failure;
    receipt.error_message = error_message;
    receipt.block_number = block_number;
}

// ─── Getters ───────────────────────────────────────────────────────

public fun receipt_id(receipt: &KeeperReceipt): &String { &receipt.receipt_id }
public fun keeper_id(receipt: &KeeperReceipt): &String { &receipt.keeper_id }
public fun vault_id(receipt: &KeeperReceipt): &String { &receipt.vault_id }
public fun market_id(receipt: &KeeperReceipt): &String { &receipt.market_id }
public fun action_type(receipt: &KeeperReceipt): &ActionType { &receipt.action_type }
public fun status(receipt: &KeeperReceipt): &ReceiptStatus { &receipt.status }
public fun walrus_blob_id(receipt: &KeeperReceipt): &String { &receipt.walrus_blob_id }

// ─── Tests ─────────────────────────────────────────────────────────

#[test_only]
public fun test_only_init(ctx: &mut TxContext): KeeperAdmin {
    KeeperAdmin { id: object::new(ctx) }
}

#[test]
public fun test_create_and_query_receipt() {
    let ctx = &mut tx_context::dummy();
    let _admin = test_only_init(ctx);

    let receipt = create_receipt(
        string::utf8(b"rec-001"),
        string::utf8(b"keeper-alice-01"),
        string::utf8(b"vault-deep-001"),
        string::utf8(b"market-btc-0425"),
        ActionType::SettledRedeem,
        ReceiptStatus::Success,
        string::utf8(b"Market settlement at epoch 1245"),
        string::utf8(b"{\"market\":\"btc-0425\"}"),
        string::utf8(b"{\"redeemed\":\"1250.50\"}"),
        string::utf8(b""),
        string::utf8(b"0xabcd..."),
        string::utf8(b"walrus-blob-abc-001"),
        1245,
        45230001,
        1250000,
        ctx,
    );

    assert!(*receipt_id(&receipt) == string::utf8(b"rec-001"), 0);
    assert!(*keeper_id(&receipt) == string::utf8(b"keeper-alice-01"), 1);
    assert!(*walrus_blob_id(&receipt) == string::utf8(b"walrus-blob-abc-001"), 2);

    let KeeperReceipt {
        id,
        receipt_id: _,
        keeper_id: _,
        vault_id: _,
        market_id: _,
        action_type: _,
        status: _,
        trigger_condition: _,
        input_json: _,
        result_json: _,
        error_message: _,
        tx_digest: _,
        walrus_blob_id: _,
        epoch: _,
        block_number: _,
        gas_used: _,
        created_at_ms: _,
    } = receipt;
    id.delete();

    // Destroy the admin marker
    let KeeperAdmin { id: _admin_id } = _admin;
    _admin_id.delete();
}

#[test]
public fun test_resolve_receipt_flow() {
    let ctx = &mut tx_context::dummy();
    let _admin = test_only_init(ctx);

    let mut receipt = create_receipt(
        string::utf8(b"rec-002"),
        string::utf8(b"keeper-bob-02"),
        string::utf8(b"vault-deep-002"),
        string::utf8(b"market-sui-0425"),
        ActionType::AutoRenewal,
        ReceiptStatus::Pending,
        string::utf8(b"Expiry within 100 blocks"),
        string::utf8(b"{\"position\":\"pos-887\"}"),
        string::utf8(b""),
        string::utf8(b""),
        string::utf8(b""),
        string::utf8(b""),
        1247,
        45232000,
        0,
        ctx,
    );

    // Resolve as success
    receipt.resolve_success(
        string::utf8(b"{\"renewed\":\"true\"}"),
        string::utf8(b"0xcdef..."),
        1520000,
    );

    assert!(*status(&receipt) == ReceiptStatus::Success, 0);
    assert!(*walrus_blob_id(&receipt) == string::utf8(b""), 1);

    // Update walrus blob
    receipt.update_walrus_blob(string::utf8(b"walrus-blob-cde-003"));

    assert!(*walrus_blob_id(&receipt) == string::utf8(b"walrus-blob-cde-003"), 2);

    let KeeperReceipt {
        id,
        receipt_id: _,
        keeper_id: _,
        vault_id: _,
        market_id: _,
        action_type: _,
        status: _,
        trigger_condition: _,
        input_json: _,
        result_json: _,
        error_message: _,
        tx_digest: _,
        walrus_blob_id: _,
        epoch: _,
        block_number: _,
        gas_used: _,
        created_at_ms: _,
    } = receipt;
    id.delete();

    // Destroy the admin marker
    let KeeperAdmin { id: _admin_id } = _admin;
    _admin_id.delete();
}
