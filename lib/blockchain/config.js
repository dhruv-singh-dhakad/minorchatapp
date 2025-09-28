const BLOCKCHAIN_CONFIG = {
    // Blockchain configuration
    DIFFICULTY: 2,  // Mining difficulty (number of leading zeros required in hash)
    BLOCK_TIME: 3000,  // Target time (in ms) for mining a block
    MAX_MESSAGES_PER_BLOCK: 10,  // Maximum number of messages that can be included in a single block

    // Network configuration
    IS_PRIVATE: true,  // Whether this is a private blockchain
    NETWORK_ID: "chatapp_local",  // Network identifier
    
    // Security settings
    MIN_MESSAGE_LENGTH: 1,  // Minimum length of a chat message
    MAX_MESSAGE_LENGTH: 1000,  // Maximum length of a chat message
    
    // User settings
    REQUIRE_AUTHENTICATION: true,  // Whether users need to authenticate (e.g., via MetaMask)
    
    // Storage settings
    PERSIST_TO_LOCAL: true,  // Whether to persist blockchain to local storage
    LOCAL_STORAGE_KEY: "chatapp_blockchain",  // Key for local storage
    
    // Transaction settings
    GAS_LIMIT: 3000000,  // Gas limit for message transactions
    
    // Consensus settings
    CONSENSUS_MECHANISM: "pow",  // Proof of Work for simplicity
    MINIMUM_PEERS: 1,  // Minimum number of peers required for consensus
};

module.exports = BLOCKCHAIN_CONFIG;