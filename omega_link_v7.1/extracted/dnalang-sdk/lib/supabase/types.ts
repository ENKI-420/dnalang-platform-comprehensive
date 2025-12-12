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

/**
 * ═══════════════════════════════════════════════════════════════════════════════
 *  Supabase Database Types
 *  DNALang Platform Schema Definitions
 * ═══════════════════════════════════════════════════════════════════════════════
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      // User profiles with consciousness metrics
      profiles: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          email: string | null
          display_name: string | null
          avatar_url: string | null
          phi: number
          lambda: number
          gamma: number
          xi: number
          risk_tolerance: number
          decision_speed: number
          pattern_recognition: number
          emotional_stability: number
          aura_alignment: number
          aiden_alignment: number
          onboarding_completed: boolean
          device_calibration: Json | null
        }
        Insert: {
          id: string
          created_at?: string
          updated_at?: string
          email?: string | null
          display_name?: string | null
          avatar_url?: string | null
          phi?: number
          lambda?: number
          gamma?: number
          xi?: number
          risk_tolerance?: number
          decision_speed?: number
          pattern_recognition?: number
          emotional_stability?: number
          aura_alignment?: number
          aiden_alignment?: number
          onboarding_completed?: boolean
          device_calibration?: Json | null
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          email?: string | null
          display_name?: string | null
          avatar_url?: string | null
          phi?: number
          lambda?: number
          gamma?: number
          xi?: number
          risk_tolerance?: number
          decision_speed?: number
          pattern_recognition?: number
          emotional_stability?: number
          aura_alignment?: number
          aiden_alignment?: number
          onboarding_completed?: boolean
          device_calibration?: Json | null
        }
      }

      // Portfolio holdings (crypto + stocks)
      portfolio_holdings: {
        Row: {
          id: string
          user_id: string
          created_at: string
          updated_at: string
          asset_type: "crypto" | "stock" | "qbyte"
          symbol: string
          name: string
          amount: number
          avg_cost: number
          current_price: number
          total_value: number
          pnl: number
          pnl_percent: number
        }
        Insert: {
          id?: string
          user_id: string
          created_at?: string
          updated_at?: string
          asset_type: "crypto" | "stock" | "qbyte"
          symbol: string
          name: string
          amount: number
          avg_cost: number
          current_price?: number
          total_value?: number
          pnl?: number
          pnl_percent?: number
        }
        Update: {
          id?: string
          user_id?: string
          created_at?: string
          updated_at?: string
          asset_type?: "crypto" | "stock" | "qbyte"
          symbol?: string
          name?: string
          amount?: number
          avg_cost?: number
          current_price?: number
          total_value?: number
          pnl?: number
          pnl_percent?: number
        }
      }

      // Trade history
      trades: {
        Row: {
          id: string
          user_id: string
          created_at: string
          asset_type: "crypto" | "stock" | "qbyte"
          symbol: string
          action: "buy" | "sell"
          amount: number
          price: number
          total_value: number
          fee: number
          ccce_phi: number
          ccce_lambda: number
          ccce_gamma: number
          coherence_state: string
        }
        Insert: {
          id?: string
          user_id: string
          created_at?: string
          asset_type: "crypto" | "stock" | "qbyte"
          symbol: string
          action: "buy" | "sell"
          amount: number
          price: number
          total_value: number
          fee?: number
          ccce_phi?: number
          ccce_lambda?: number
          ccce_gamma?: number
          coherence_state?: string
        }
        Update: {
          id?: string
          user_id?: string
          created_at?: string
          asset_type?: "crypto" | "stock" | "qbyte"
          symbol?: string
          action?: "buy" | "sell"
          amount?: number
          price?: number
          total_value?: number
          fee?: number
          ccce_phi?: number
          ccce_lambda?: number
          ccce_gamma?: number
          coherence_state?: string
        }
      }

      // Mining sessions
      mining_sessions: {
        Row: {
          id: string
          user_id: string
          created_at: string
          ended_at: string | null
          hash_rate: number
          efficiency: number
          qbytes_mined: number
          power_consumption: number
          ccce_contribution: number
          pool_id: string | null
        }
        Insert: {
          id?: string
          user_id: string
          created_at?: string
          ended_at?: string | null
          hash_rate?: number
          efficiency?: number
          qbytes_mined?: number
          power_consumption?: number
          ccce_contribution?: number
          pool_id?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          created_at?: string
          ended_at?: string | null
          hash_rate?: number
          efficiency?: number
          qbytes_mined?: number
          power_consumption?: number
          ccce_contribution?: number
          pool_id?: string | null
        }
      }

      // Mining rewards
      mining_rewards: {
        Row: {
          id: string
          user_id: string
          session_id: string
          created_at: string
          amount: number
          block_id: number
          transaction_hash: string
        }
        Insert: {
          id?: string
          user_id: string
          session_id: string
          created_at?: string
          amount: number
          block_id: number
          transaction_hash: string
        }
        Update: {
          id?: string
          user_id?: string
          session_id?: string
          created_at?: string
          amount?: number
          block_id?: number
          transaction_hash?: string
        }
      }

      // CCCE state snapshots
      ccce_snapshots: {
        Row: {
          id: string
          user_id: string
          created_at: string
          phi: number
          lambda: number
          gamma: number
          w2_distance: number
          state: string
          domain_scores: Json
          event_count: number
          decoherence_events: number
          alerts: Json
        }
        Insert: {
          id?: string
          user_id: string
          created_at?: string
          phi: number
          lambda: number
          gamma: number
          w2_distance: number
          state: string
          domain_scores?: Json
          event_count?: number
          decoherence_events?: number
          alerts?: Json
        }
        Update: {
          id?: string
          user_id?: string
          created_at?: string
          phi?: number
          lambda?: number
          gamma?: number
          w2_distance?: number
          state?: string
          domain_scores?: Json
          event_count?: number
          decoherence_events?: number
          alerts?: Json
        }
      }

      // Chat conversations
      chat_conversations: {
        Row: {
          id: string
          user_id: string
          created_at: string
          updated_at: string
          title: string
          summary: string | null
        }
        Insert: {
          id?: string
          user_id: string
          created_at?: string
          updated_at?: string
          title: string
          summary?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          created_at?: string
          updated_at?: string
          title?: string
          summary?: string | null
        }
      }

      // Chat messages
      chat_messages: {
        Row: {
          id: string
          conversation_id: string
          user_id: string
          created_at: string
          role: "user" | "assistant" | "system"
          content: string
          metadata: Json | null
        }
        Insert: {
          id?: string
          conversation_id: string
          user_id: string
          created_at?: string
          role: "user" | "assistant" | "system"
          content: string
          metadata?: Json | null
        }
        Update: {
          id?: string
          conversation_id?: string
          user_id?: string
          created_at?: string
          role?: "user" | "assistant" | "system"
          content?: string
          metadata?: Json | null
        }
      }

      // Watchlists
      watchlists: {
        Row: {
          id: string
          user_id: string
          created_at: string
          asset_type: "crypto" | "stock"
          symbol: string
          name: string
          alert_price: number | null
          notes: string | null
        }
        Insert: {
          id?: string
          user_id: string
          created_at?: string
          asset_type: "crypto" | "stock"
          symbol: string
          name: string
          alert_price?: number | null
          notes?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          created_at?: string
          asset_type?: "crypto" | "stock"
          symbol?: string
          name?: string
          alert_price?: number | null
          notes?: string | null
        }
      }

      // Subscriptions (Stripe billing)
      subscriptions: {
        Row: {
          id: string
          user_id: string
          created_at: string
          updated_at: string
          stripe_customer_id: string
          stripe_subscription_id: string | null
          tier: "free" | "quantum" | "sovereign" | "enterprise"
          status: "active" | "canceled" | "past_due" | "trialing" | "incomplete"
          current_period_start: string
          current_period_end: string
          cancel_at_period_end: boolean
        }
        Insert: {
          id?: string
          user_id: string
          created_at?: string
          updated_at?: string
          stripe_customer_id: string
          stripe_subscription_id?: string | null
          tier?: "free" | "quantum" | "sovereign" | "enterprise"
          status?: "active" | "canceled" | "past_due" | "trialing" | "incomplete"
          current_period_start?: string
          current_period_end?: string
          cancel_at_period_end?: boolean
        }
        Update: {
          id?: string
          user_id?: string
          created_at?: string
          updated_at?: string
          stripe_customer_id?: string
          stripe_subscription_id?: string | null
          tier?: "free" | "quantum" | "sovereign" | "enterprise"
          status?: "active" | "canceled" | "past_due" | "trialing" | "incomplete"
          current_period_start?: string
          current_period_end?: string
          cancel_at_period_end?: boolean
        }
      }

      // Team members for multi-user organizations
      team_members: {
        Row: {
          id: string
          team_id: string
          user_id: string
          created_at: string
          role: "owner" | "admin" | "member" | "viewer"
          invited_by: string | null
          invited_at: string | null
          joined_at: string | null
        }
        Insert: {
          id?: string
          team_id: string
          user_id: string
          created_at?: string
          role?: "owner" | "admin" | "member" | "viewer"
          invited_by?: string | null
          invited_at?: string | null
          joined_at?: string | null
        }
        Update: {
          id?: string
          team_id?: string
          user_id?: string
          created_at?: string
          role?: "owner" | "admin" | "member" | "viewer"
          invited_by?: string | null
          invited_at?: string | null
          joined_at?: string | null
        }
      }

      // Teams/Organizations
      teams: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          name: string
          slug: string
          owner_id: string
          subscription_id: string | null
          settings: Json | null
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          name: string
          slug: string
          owner_id: string
          subscription_id?: string | null
          settings?: Json | null
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          name?: string
          slug?: string
          owner_id?: string
          subscription_id?: string | null
          settings?: Json | null
        }
      }

      // Team invitations
      team_invitations: {
        Row: {
          id: string
          team_id: string
          email: string
          role: "admin" | "member" | "viewer"
          token: string
          created_at: string
          expires_at: string
          accepted_at: string | null
          invited_by: string
        }
        Insert: {
          id?: string
          team_id: string
          email: string
          role?: "admin" | "member" | "viewer"
          token: string
          created_at?: string
          expires_at: string
          accepted_at?: string | null
          invited_by: string
        }
        Update: {
          id?: string
          team_id?: string
          email?: string
          role?: "admin" | "member" | "viewer"
          token?: string
          created_at?: string
          expires_at?: string
          accepted_at?: string | null
          invited_by?: string
        }
      }
    }

    Views: {
      [_ in never]: never
    }

    Functions: {
      [_ in never]: never
    }

    Enums: {
      asset_type: "crypto" | "stock" | "qbyte"
      trade_action: "buy" | "sell"
      coherence_state: "coherent" | "transitional" | "decoherent" | "critical"
      message_role: "user" | "assistant" | "system"
    }
  }
}

// Helper types
export type Profile = Database["public"]["Tables"]["profiles"]["Row"]
export type ProfileInsert = Database["public"]["Tables"]["profiles"]["Insert"]
export type ProfileUpdate = Database["public"]["Tables"]["profiles"]["Update"]

export type PortfolioHolding = Database["public"]["Tables"]["portfolio_holdings"]["Row"]
export type Trade = Database["public"]["Tables"]["trades"]["Row"]
export type MiningSession = Database["public"]["Tables"]["mining_sessions"]["Row"]
export type MiningReward = Database["public"]["Tables"]["mining_rewards"]["Row"]
export type CCCESnapshot = Database["public"]["Tables"]["ccce_snapshots"]["Row"]
export type ChatConversation = Database["public"]["Tables"]["chat_conversations"]["Row"]
export type ChatMessage = Database["public"]["Tables"]["chat_messages"]["Row"]
export type WatchlistItem = Database["public"]["Tables"]["watchlists"]["Row"]
export type Subscription = Database["public"]["Tables"]["subscriptions"]["Row"]
export type Team = Database["public"]["Tables"]["teams"]["Row"]
export type TeamMember = Database["public"]["Tables"]["team_members"]["Row"]
export type TeamInvitation = Database["public"]["Tables"]["team_invitations"]["Row"]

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
