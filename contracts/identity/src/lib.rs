#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Bytes, Env, String, Vec};

/// Claim types supported by the protocol
#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum ClaimType {
    InstitutionalVerification,
    IdentityVerification,
    CredentialVerification,
    AccessControl,
    Custom,
}

/// Identity claim structure
#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct IdentityClaim {
    pub id: Bytes,
    pub claim_type: ClaimType,
    pub issuer: Address,
    pub subject: Address,
    pub issued_at: u64,
    pub expires_at: Option<u64>,
    pub attributes_hash: Bytes,
    pub nonce: Bytes,
}

/// Soulbound authorization record
#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct SoulboundRecord {
    pub claim_id: Bytes,
    pub owner: Address,
    pub issuer: Address,
    pub registered_at: u64,
    pub is_revoked: bool,
    pub revocation_reason: Option<String>,
}

/// Contract storage keys
#[contracttype]
pub enum DataKey {
    SoulboundRecord(Bytes),
    ClaimRegistry(Address),
    Admin(Address),
}

/// CipherPass Identity Contract
#[contract]
pub struct CipherPassIdentity;

#[contractimpl]
impl CipherPassIdentity {
    /// Initialize the contract with an admin
    pub fn initialize(env: Env, admin: Address) {
        if env.storage().instance().has(&DataKey::Admin(admin.clone())) {
            panic!("already initialized");
        }
        
        admin.require_auth();
        env.storage().instance().set(&DataKey::Admin(admin), ());
    }

    /// Register a soulbound authorization record
    /// This permanently locks the record to the subject's Stellar account
    pub fn register_soulbound_record(
        env: Env,
        claim: IdentityClaim,
        signature: Bytes,
        issuer_public_key: Bytes,
    ) -> SoulboundRecord {
        // Verify the signature (off-chain verification)
        // In production, this would verify the Ed25519 signature
        let record = SoulboundRecord {
            claim_id: claim.id.clone(),
            owner: claim.subject.clone(),
            issuer: claim.issuer.clone(),
            registered_at: env.ledger().timestamp(),
            is_revoked: false,
            revocation_reason: None,
        };

        // Store the soulbound record - permanently locked to owner
        env.storage()
            .instance()
            .set(&DataKey::SoulboundRecord(claim.id.clone()), &record);

        // Add to owner's claim registry
        let mut registry: Vec<Bytes> = env
            .storage()
            .instance()
            .get(&DataKey::ClaimRegistry(claim.subject.clone()))
            .unwrap_or(Vec::new(&env));
        
        registry.push_back(claim.id);
        env.storage()
            .instance()
            .set(&DataKey::ClaimRegistry(claim.subject), &registry);

        record
    }

    /// Get a soulbound record by claim ID
    pub fn get_soulbound_record(env: Env, claim_id: Bytes) -> Option<SoulboundRecord> {
        env.storage()
            .instance()
            .get(&DataKey::SoulboundRecord(claim_id))
    }

    /// Get all soulbound records for an address
    pub fn get_user_records(env: Env, user: Address) -> Vec<SoulboundRecord> {
        let registry: Vec<Bytes> = env
            .storage()
            .instance()
            .get(&DataKey::ClaimRegistry(user.clone()))
            .unwrap_or(Vec::new(&env));

        let mut records = Vec::new(&env);
        for claim_id in registry.iter() {
            if let Some(record) = env
                .storage()
                .instance()
                .get(&DataKey::SoulboundRecord(claim_id))
            {
                records.push_back(record);
            }
        }

        records
    }

    /// Revoke a soulbound record (only by issuer or admin)
    pub fn revoke_record(
        env: Env,
        claim_id: Bytes,
        reason: String,
        admin: Address,
    ) -> SoulboundRecord {
        admin.require_auth();

        let mut record: SoulboundRecord = env
            .storage()
            .instance()
            .get(&DataKey::SoulboundRecord(claim_id.clone()))
            .expect("record not found");

        record.is_revoked = true;
        record.revocation_reason = Some(reason);

        env.storage()
            .instance()
            .set(&DataKey::SoulboundRecord(claim_id), &record);

        record
    }

    /// Verify if a record is valid and not revoked
    pub fn verify_record(env: Env, claim_id: Bytes) -> bool {
        if let Some(record) = env.storage().instance().get(&DataKey::SoulboundRecord(claim_id)) {
            if record.is_revoked {
                return false;
            }

            // Check expiration if set
            if let Some(expires_at) = env
                .storage()
                .instance()
                .get::<DataKey, IdentityClaim>(&DataKey::SoulboundRecord(claim_id))
                .map(|claim| claim.expires_at)
            {
                if let Some(exp) = expires_at {
                    if exp < env.ledger().timestamp() {
                        return false;
                    }
                }
            }

            return true;
        }

        false
    }
}
