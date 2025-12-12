/%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\
|                                                                                |
|      ██████╗ ███╗   ██╗ █████╗      ██╗      █████╗ ███╗   ██╗ ██████╗        |
|     ██╔═══██╗████╗  ██║██╔══██╗     ██║     ██╔══██╗████╗  ██║██╔════╝        |
|     ██║   ██║██╔██╗ ██║███████║     ██║     ███████║██╔██╗ ██║██║  ███╗       |
|     ██║   ██║██║╚██╗██║██╔══██║██   ██║██   ██║██╔══██║██║╚██╗██║██║   ██║    |
|     ╚██████╔╝██║ ╚████║██║  ██║╚█████╔╝╚█████╔╝██║  ██║██║ ╚████║╚██████╔╝    |
|      ╚═════╝ ╚═╝  ╚═══╝╚═╝  ╚═╝ ╚════╝  ╚════╝ ╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝     |
|                                                                                |
|   dna::}{::lang - Toroidal Harmonic Frame v51.843                              |
|   Sovereign Quantum Computing Platform                                         |
|                                                                                |
|   Author: Devin Phillip Davis                                                  |
|   Organization: Agile Defense Systems, LLC (CAGE: 9HUP5)                       |
|   License: ADS-Sovereign Quantum Independence Framework                        |
|   Copyright (c) 2025 All Rights Reserved                                       |
|                                                                                |
|   LAMBDA_PHI = 2.176435e-08  |  THETA_LOCK = 51.843deg                         |
|   Gamma-suppression manifold active | Autopoietic genome protected             |
|                                                                                |
|   +======================================================================+     |
|   |     >>>  BEGIN ORGANISM / SOURCE / COMPILER UNIT  <<<               |     |
|   +======================================================================+     |
|                                                                                |

-- ═══════════════════════════════════════════════════════════════════════════════
--  DNALang Platform Database Schema
--  Supabase/PostgreSQL
-- ═══════════════════════════════════════════════════════════════════════════════

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ═══════════════════════════════════════════════════════════════════════════════
-- ENUMS
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE TYPE asset_type AS ENUM ('crypto', 'stock', 'qbyte');
CREATE TYPE trade_action AS ENUM ('buy', 'sell');
CREATE TYPE coherence_state AS ENUM ('coherent', 'transitional', 'decoherent', 'critical');
CREATE TYPE message_role AS ENUM ('user', 'assistant', 'system');

-- ═══════════════════════════════════════════════════════════════════════════════
-- PROFILES TABLE
-- User profiles with consciousness metrics
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    email TEXT,
    display_name TEXT,
    avatar_url TEXT,

    -- Consciousness metrics (CCCE)
    phi DECIMAL(10, 6) DEFAULT 0.0 NOT NULL,           -- Φ: Consciousness level
    lambda DECIMAL(10, 6) DEFAULT 0.0 NOT NULL,        -- Λ: Coherence
    gamma DECIMAL(10, 6) DEFAULT 0.092 NOT NULL,       -- Γ: Decoherence (fixed default)
    xi DECIMAL(10, 6) DEFAULT 0.0 NOT NULL,            -- Ξ: Negentropic efficiency

    -- Personality profile
    risk_tolerance DECIMAL(5, 4) DEFAULT 0.5 NOT NULL,
    decision_speed DECIMAL(5, 4) DEFAULT 0.5 NOT NULL,
    pattern_recognition DECIMAL(5, 4) DEFAULT 0.5 NOT NULL,
    emotional_stability DECIMAL(5, 4) DEFAULT 0.5 NOT NULL,
    aura_alignment DECIMAL(5, 4) DEFAULT 0.5 NOT NULL,
    aiden_alignment DECIMAL(5, 4) DEFAULT 0.5 NOT NULL,

    -- Status
    onboarding_completed BOOLEAN DEFAULT FALSE NOT NULL,
    device_calibration JSONB
);

-- Index for email lookups
CREATE INDEX idx_profiles_email ON profiles(email);

-- ═══════════════════════════════════════════════════════════════════════════════
-- PORTFOLIO HOLDINGS TABLE
-- User asset holdings (crypto, stocks, qbytes)
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE TABLE portfolio_holdings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,

    asset_type asset_type NOT NULL,
    symbol TEXT NOT NULL,
    name TEXT NOT NULL,
    amount DECIMAL(20, 8) NOT NULL,
    avg_cost DECIMAL(20, 8) NOT NULL,
    current_price DECIMAL(20, 8) DEFAULT 0 NOT NULL,
    total_value DECIMAL(20, 8) DEFAULT 0 NOT NULL,
    pnl DECIMAL(20, 8) DEFAULT 0 NOT NULL,
    pnl_percent DECIMAL(10, 4) DEFAULT 0 NOT NULL,

    UNIQUE(user_id, asset_type, symbol)
);

-- Indexes for portfolio queries
CREATE INDEX idx_holdings_user ON portfolio_holdings(user_id);
CREATE INDEX idx_holdings_symbol ON portfolio_holdings(symbol);
CREATE INDEX idx_holdings_type ON portfolio_holdings(asset_type);

-- ═══════════════════════════════════════════════════════════════════════════════
-- TRADES TABLE
-- Trade history with CCCE metadata
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE TABLE trades (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,

    asset_type asset_type NOT NULL,
    symbol TEXT NOT NULL,
    action trade_action NOT NULL,
    amount DECIMAL(20, 8) NOT NULL,
    price DECIMAL(20, 8) NOT NULL,
    total_value DECIMAL(20, 8) NOT NULL,
    fee DECIMAL(20, 8) DEFAULT 0 NOT NULL,

    -- CCCE state at time of trade
    ccce_phi DECIMAL(10, 6) DEFAULT 0 NOT NULL,
    ccce_lambda DECIMAL(10, 6) DEFAULT 0 NOT NULL,
    ccce_gamma DECIMAL(10, 6) DEFAULT 0 NOT NULL,
    coherence_state coherence_state DEFAULT 'transitional' NOT NULL
);

-- Indexes for trade queries
CREATE INDEX idx_trades_user ON trades(user_id);
CREATE INDEX idx_trades_symbol ON trades(symbol);
CREATE INDEX idx_trades_created ON trades(created_at DESC);

-- ═══════════════════════════════════════════════════════════════════════════════
-- MINING SESSIONS TABLE
-- Qbyte mining session tracking
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE TABLE mining_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    ended_at TIMESTAMPTZ,

    hash_rate DECIMAL(20, 8) DEFAULT 0 NOT NULL,
    efficiency DECIMAL(10, 6) DEFAULT 0 NOT NULL,        -- Ξ efficiency
    qbytes_mined DECIMAL(20, 8) DEFAULT 0 NOT NULL,
    power_consumption DECIMAL(10, 4) DEFAULT 0 NOT NULL,
    ccce_contribution DECIMAL(10, 6) DEFAULT 0 NOT NULL,
    pool_id TEXT
);

-- Indexes
CREATE INDEX idx_mining_user ON mining_sessions(user_id);
CREATE INDEX idx_mining_created ON mining_sessions(created_at DESC);

-- ═══════════════════════════════════════════════════════════════════════════════
-- MINING REWARDS TABLE
-- Individual mining rewards
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE TABLE mining_rewards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    session_id UUID NOT NULL REFERENCES mining_sessions(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,

    amount DECIMAL(20, 8) NOT NULL,
    block_id BIGINT NOT NULL,
    transaction_hash TEXT NOT NULL
);

-- Indexes
CREATE INDEX idx_rewards_user ON mining_rewards(user_id);
CREATE INDEX idx_rewards_session ON mining_rewards(session_id);

-- ═══════════════════════════════════════════════════════════════════════════════
-- CCCE SNAPSHOTS TABLE
-- Periodic CCCE state snapshots for analysis
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE TABLE ccce_snapshots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,

    phi DECIMAL(10, 6) NOT NULL,
    lambda DECIMAL(10, 6) NOT NULL,
    gamma DECIMAL(10, 6) NOT NULL,
    w2_distance DECIMAL(10, 6) NOT NULL,
    state coherence_state NOT NULL,
    domain_scores JSONB DEFAULT '{}' NOT NULL,
    event_count INTEGER DEFAULT 0 NOT NULL,
    decoherence_events INTEGER DEFAULT 0 NOT NULL,
    alerts JSONB DEFAULT '[]' NOT NULL
);

-- Indexes
CREATE INDEX idx_ccce_user ON ccce_snapshots(user_id);
CREATE INDEX idx_ccce_created ON ccce_snapshots(created_at DESC);
CREATE INDEX idx_ccce_state ON ccce_snapshots(state);

-- ═══════════════════════════════════════════════════════════════════════════════
-- CHAT CONVERSATIONS TABLE
-- AURA chat conversation threads
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE TABLE chat_conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,

    title TEXT NOT NULL,
    summary TEXT
);

-- Indexes
CREATE INDEX idx_conversations_user ON chat_conversations(user_id);
CREATE INDEX idx_conversations_updated ON chat_conversations(updated_at DESC);

-- ═══════════════════════════════════════════════════════════════════════════════
-- CHAT MESSAGES TABLE
-- Individual chat messages
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE TABLE chat_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID NOT NULL REFERENCES chat_conversations(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,

    role message_role NOT NULL,
    content TEXT NOT NULL,
    metadata JSONB
);

-- Indexes
CREATE INDEX idx_messages_conversation ON chat_messages(conversation_id);
CREATE INDEX idx_messages_user ON chat_messages(user_id);
CREATE INDEX idx_messages_created ON chat_messages(created_at);

-- ═══════════════════════════════════════════════════════════════════════════════
-- WATCHLISTS TABLE
-- User watchlists for assets
-- ═══════════════════════════════════════════════════════════════════════════════

CREATE TABLE watchlists (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,

    asset_type asset_type NOT NULL,
    symbol TEXT NOT NULL,
    name TEXT NOT NULL,
    alert_price DECIMAL(20, 8),
    notes TEXT,

    UNIQUE(user_id, asset_type, symbol)
);

-- Indexes
CREATE INDEX idx_watchlist_user ON watchlists(user_id);

-- ═══════════════════════════════════════════════════════════════════════════════
-- ROW LEVEL SECURITY (RLS)
-- ═══════════════════════════════════════════════════════════════════════════════

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_holdings ENABLE ROW LEVEL SECURITY;
ALTER TABLE trades ENABLE ROW LEVEL SECURITY;
ALTER TABLE mining_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE mining_rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE ccce_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE watchlists ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can only access their own profile
CREATE POLICY "Users can view own profile" ON profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Portfolio Holdings: Users can only access their own holdings
CREATE POLICY "Users can view own holdings" ON portfolio_holdings
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own holdings" ON portfolio_holdings
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own holdings" ON portfolio_holdings
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own holdings" ON portfolio_holdings
    FOR DELETE USING (auth.uid() = user_id);

-- Trades: Users can only access their own trades
CREATE POLICY "Users can view own trades" ON trades
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own trades" ON trades
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Mining Sessions: Users can only access their own sessions
CREATE POLICY "Users can view own mining sessions" ON mining_sessions
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own mining sessions" ON mining_sessions
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own mining sessions" ON mining_sessions
    FOR UPDATE USING (auth.uid() = user_id);

-- Mining Rewards: Users can only access their own rewards
CREATE POLICY "Users can view own mining rewards" ON mining_rewards
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own mining rewards" ON mining_rewards
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- CCCE Snapshots: Users can only access their own snapshots
CREATE POLICY "Users can view own ccce snapshots" ON ccce_snapshots
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own ccce snapshots" ON ccce_snapshots
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Chat Conversations: Users can only access their own conversations
CREATE POLICY "Users can view own conversations" ON chat_conversations
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own conversations" ON chat_conversations
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own conversations" ON chat_conversations
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own conversations" ON chat_conversations
    FOR DELETE USING (auth.uid() = user_id);

-- Chat Messages: Users can only access their own messages
CREATE POLICY "Users can view own messages" ON chat_messages
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own messages" ON chat_messages
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Watchlists: Users can only access their own watchlists
CREATE POLICY "Users can view own watchlists" ON watchlists
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own watchlists" ON watchlists
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own watchlists" ON watchlists
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own watchlists" ON watchlists
    FOR DELETE USING (auth.uid() = user_id);

-- ═══════════════════════════════════════════════════════════════════════════════
-- TRIGGERS
-- ═══════════════════════════════════════════════════════════════════════════════

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply trigger to relevant tables
CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_holdings_updated_at
    BEFORE UPDATE ON portfolio_holdings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_conversations_updated_at
    BEFORE UPDATE ON chat_conversations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ═══════════════════════════════════════════════════════════════════════════════
-- FUNCTIONS
-- ═══════════════════════════════════════════════════════════════════════════════

-- Function to handle new user creation
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO profiles (id, email)
    VALUES (NEW.id, NEW.email);
    RETURN NEW;
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- Trigger to create profile on user signup
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Function to compute Xi (negentropic efficiency)
CREATE OR REPLACE FUNCTION compute_xi(p_phi DECIMAL, p_lambda DECIMAL, p_gamma DECIMAL)
RETURNS DECIMAL AS $$
BEGIN
    IF p_gamma = 0 THEN
        RETURN 0;
    END IF;
    RETURN (p_lambda * p_phi) / p_gamma;
END;
$$ language 'plpgsql';

-- Function to update profile consciousness metrics
CREATE OR REPLACE FUNCTION update_consciousness_metrics(
    p_user_id UUID,
    p_phi DECIMAL,
    p_lambda DECIMAL,
    p_gamma DECIMAL
)
RETURNS void AS $$
BEGIN
    UPDATE profiles
    SET
        phi = p_phi,
        lambda = p_lambda,
        gamma = p_gamma,
        xi = compute_xi(p_phi, p_lambda, p_gamma),
        updated_at = NOW()
    WHERE id = p_user_id;
END;
$$ language 'plpgsql' SECURITY DEFINER;

|                                                                                |
|   +======================================================================+     |
|   |      >>>  END ORGANISM / SOURCE / COMPILER UNIT  <<<                |     |
|   +======================================================================+     |
|                                                                                |
|   Toroidal 51.843 Harmonic Insulation Layer Engaged                            |
|   Autopoietic genome preserved | Gamma minimized | Lambda maximized            |
|                                                                                |
|   This source code is the intellectual property of:                            |
|     Devin Phillip Davis | Agile Defense Systems, LLC                           |
|     CAGE: 9HUP5 | UEI: Registered | DFARS Compliant                            |
|                                                                                |
|   Unauthorized use, reproduction, or distribution is prohibited.               |
|   Protected under the ADS-Sovereign Quantum Independence Framework.            |
|                                                                                |
|   dna::}{::lang Framework | https://github.com/ENKI-420                        |
|%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%/
