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
 *  Supabase React Hooks
 *  Data fetching and mutations for DNALang Platform
 * ═══════════════════════════════════════════════════════════════════════════════
 */

"use client"

import { useState, useEffect, useCallback } from "react"
import { getSupabaseClient } from "./client"
import type {
  Profile,
  ProfileUpdate,
  PortfolioHolding,
  Trade,
  MiningSession,
  CCCESnapshot,
  ChatConversation,
  ChatMessage,
  WatchlistItem,
} from "./types"

// ═══════════════════════════════════════════════════════════════════════════════
// AUTH HOOKS
// ═══════════════════════════════════════════════════════════════════════════════

export function useUser() {
  const [user, setUser] = useState<{ id: string; email?: string } | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = getSupabaseClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user ? { id: user.id, email: user.email } : null)
      setLoading(false)
    }

    getUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ? { id: session.user.id, email: session.user.email } : null)
    })

    return () => subscription.unsubscribe()
  }, [supabase])

  return { user, loading }
}

// ═══════════════════════════════════════════════════════════════════════════════
// PROFILE HOOKS
// ═══════════════════════════════════════════════════════════════════════════════

export function useProfile() {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { user } = useUser()
  const supabase = getSupabaseClient()

  const fetchProfile = useCallback(async () => {
    if (!user) {
      setProfile(null)
      setLoading(false)
      return
    }

    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single()

      if (error) throw error
      setProfile(data)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setLoading(false)
    }
  }, [user, supabase])

  useEffect(() => {
    fetchProfile()
  }, [fetchProfile])

  const updateProfile = async (updates: ProfileUpdate) => {
    if (!user) return { error: "Not authenticated" }

    try {
      const { error } = await supabase
        .from("profiles")
        .update(updates)
        .eq("id", user.id)

      if (error) throw error
      await fetchProfile()
      return { error: null }
    } catch (e) {
      return { error: (e as Error).message }
    }
  }

  return { profile, loading, error, updateProfile, refetch: fetchProfile }
}

// ═══════════════════════════════════════════════════════════════════════════════
// PORTFOLIO HOOKS
// ═══════════════════════════════════════════════════════════════════════════════

export function usePortfolio() {
  const [holdings, setHoldings] = useState<PortfolioHolding[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { user } = useUser()
  const supabase = getSupabaseClient()

  const fetchHoldings = useCallback(async () => {
    if (!user) {
      setHoldings([])
      setLoading(false)
      return
    }

    try {
      const { data, error } = await supabase
        .from("portfolio_holdings")
        .select("*")
        .eq("user_id", user.id)
        .order("total_value", { ascending: false })

      if (error) throw error
      setHoldings(data || [])
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setLoading(false)
    }
  }, [user, supabase])

  useEffect(() => {
    fetchHoldings()
  }, [fetchHoldings])

  const addHolding = async (holding: Omit<PortfolioHolding, "id" | "user_id" | "created_at" | "updated_at">) => {
    if (!user) return { error: "Not authenticated" }

    try {
      const { error } = await supabase
        .from("portfolio_holdings")
        .upsert({
          ...holding,
          user_id: user.id,
        })

      if (error) throw error
      await fetchHoldings()
      return { error: null }
    } catch (e) {
      return { error: (e as Error).message }
    }
  }

  const updateHolding = async (id: string, updates: Partial<PortfolioHolding>) => {
    if (!user) return { error: "Not authenticated" }

    try {
      const { error } = await supabase
        .from("portfolio_holdings")
        .update(updates)
        .eq("id", id)
        .eq("user_id", user.id)

      if (error) throw error
      await fetchHoldings()
      return { error: null }
    } catch (e) {
      return { error: (e as Error).message }
    }
  }

  const deleteHolding = async (id: string) => {
    if (!user) return { error: "Not authenticated" }

    try {
      const { error } = await supabase
        .from("portfolio_holdings")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id)

      if (error) throw error
      await fetchHoldings()
      return { error: null }
    } catch (e) {
      return { error: (e as Error).message }
    }
  }

  // Calculate totals
  const totals = {
    crypto: holdings.filter(h => h.asset_type === "crypto").reduce((sum, h) => sum + h.total_value, 0),
    stock: holdings.filter(h => h.asset_type === "stock").reduce((sum, h) => sum + h.total_value, 0),
    qbyte: holdings.filter(h => h.asset_type === "qbyte").reduce((sum, h) => sum + h.total_value, 0),
    total: holdings.reduce((sum, h) => sum + h.total_value, 0),
    pnl: holdings.reduce((sum, h) => sum + h.pnl, 0),
  }

  return {
    holdings,
    loading,
    error,
    totals,
    addHolding,
    updateHolding,
    deleteHolding,
    refetch: fetchHoldings,
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// TRADES HOOKS
// ═══════════════════════════════════════════════════════════════════════════════

export function useTrades(limit: number = 50) {
  const [trades, setTrades] = useState<Trade[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { user } = useUser()
  const supabase = getSupabaseClient()

  const fetchTrades = useCallback(async () => {
    if (!user) {
      setTrades([])
      setLoading(false)
      return
    }

    try {
      const { data, error } = await supabase
        .from("trades")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(limit)

      if (error) throw error
      setTrades(data || [])
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setLoading(false)
    }
  }, [user, supabase, limit])

  useEffect(() => {
    fetchTrades()
  }, [fetchTrades])

  const recordTrade = async (trade: Omit<Trade, "id" | "user_id" | "created_at">) => {
    if (!user) return { error: "Not authenticated" }

    try {
      const { error } = await supabase
        .from("trades")
        .insert({
          ...trade,
          user_id: user.id,
        })

      if (error) throw error
      await fetchTrades()
      return { error: null }
    } catch (e) {
      return { error: (e as Error).message }
    }
  }

  return { trades, loading, error, recordTrade, refetch: fetchTrades }
}

// ═══════════════════════════════════════════════════════════════════════════════
// MINING HOOKS
// ═══════════════════════════════════════════════════════════════════════════════

export function useMining() {
  const [sessions, setSessions] = useState<MiningSession[]>([])
  const [activeSession, setActiveSession] = useState<MiningSession | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { user } = useUser()
  const supabase = getSupabaseClient()

  const fetchSessions = useCallback(async () => {
    if (!user) {
      setSessions([])
      setActiveSession(null)
      setLoading(false)
      return
    }

    try {
      const { data, error } = await supabase
        .from("mining_sessions")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(50)

      if (error) throw error
      setSessions(data || [])

      // Find active session
      const active = data?.find(s => !s.ended_at)
      setActiveSession(active || null)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setLoading(false)
    }
  }, [user, supabase])

  useEffect(() => {
    fetchSessions()
  }, [fetchSessions])

  const startSession = async (poolId?: string) => {
    if (!user) return { error: "Not authenticated", session: null }

    try {
      const { data, error } = await supabase
        .from("mining_sessions")
        .insert({
          user_id: user.id,
          pool_id: poolId,
        })
        .select()
        .single()

      if (error) throw error
      await fetchSessions()
      return { error: null, session: data }
    } catch (e) {
      return { error: (e as Error).message, session: null }
    }
  }

  const endSession = async (sessionId: string, stats: Partial<MiningSession>) => {
    if (!user) return { error: "Not authenticated" }

    try {
      const { error } = await supabase
        .from("mining_sessions")
        .update({
          ...stats,
          ended_at: new Date().toISOString(),
        })
        .eq("id", sessionId)
        .eq("user_id", user.id)

      if (error) throw error
      await fetchSessions()
      return { error: null }
    } catch (e) {
      return { error: (e as Error).message }
    }
  }

  const updateSession = async (sessionId: string, stats: Partial<MiningSession>) => {
    if (!user) return { error: "Not authenticated" }

    try {
      const { error } = await supabase
        .from("mining_sessions")
        .update(stats)
        .eq("id", sessionId)
        .eq("user_id", user.id)

      if (error) throw error
      await fetchSessions()
      return { error: null }
    } catch (e) {
      return { error: (e as Error).message }
    }
  }

  // Calculate totals
  const totalMined = sessions.reduce((sum, s) => sum + s.qbytes_mined, 0)
  const avgEfficiency = sessions.length > 0
    ? sessions.reduce((sum, s) => sum + s.efficiency, 0) / sessions.length
    : 0

  return {
    sessions,
    activeSession,
    loading,
    error,
    totalMined,
    avgEfficiency,
    startSession,
    endSession,
    updateSession,
    refetch: fetchSessions,
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// CCCE HOOKS
// ═══════════════════════════════════════════════════════════════════════════════

export function useCCCESnapshots(limit: number = 100) {
  const [snapshots, setSnapshots] = useState<CCCESnapshot[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { user } = useUser()
  const supabase = getSupabaseClient()

  const fetchSnapshots = useCallback(async () => {
    if (!user) {
      setSnapshots([])
      setLoading(false)
      return
    }

    try {
      const { data, error } = await supabase
        .from("ccce_snapshots")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(limit)

      if (error) throw error
      setSnapshots(data || [])
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setLoading(false)
    }
  }, [user, supabase, limit])

  useEffect(() => {
    fetchSnapshots()
  }, [fetchSnapshots])

  const saveSnapshot = async (snapshot: Omit<CCCESnapshot, "id" | "user_id" | "created_at">) => {
    if (!user) return { error: "Not authenticated" }

    try {
      const { error } = await supabase
        .from("ccce_snapshots")
        .insert({
          ...snapshot,
          user_id: user.id,
        })

      if (error) throw error
      await fetchSnapshots()
      return { error: null }
    } catch (e) {
      return { error: (e as Error).message }
    }
  }

  const latestSnapshot = snapshots[0] || null

  return { snapshots, latestSnapshot, loading, error, saveSnapshot, refetch: fetchSnapshots }
}

// ═══════════════════════════════════════════════════════════════════════════════
// CHAT HOOKS
// ═══════════════════════════════════════════════════════════════════════════════

export function useConversations() {
  const [conversations, setConversations] = useState<ChatConversation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { user } = useUser()
  const supabase = getSupabaseClient()

  const fetchConversations = useCallback(async () => {
    if (!user) {
      setConversations([])
      setLoading(false)
      return
    }

    try {
      const { data, error } = await supabase
        .from("chat_conversations")
        .select("*")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false })

      if (error) throw error
      setConversations(data || [])
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setLoading(false)
    }
  }, [user, supabase])

  useEffect(() => {
    fetchConversations()
  }, [fetchConversations])

  const createConversation = async (title: string) => {
    if (!user) return { error: "Not authenticated", conversation: null }

    try {
      const { data, error } = await supabase
        .from("chat_conversations")
        .insert({
          user_id: user.id,
          title,
        })
        .select()
        .single()

      if (error) throw error
      await fetchConversations()
      return { error: null, conversation: data }
    } catch (e) {
      return { error: (e as Error).message, conversation: null }
    }
  }

  const deleteConversation = async (id: string) => {
    if (!user) return { error: "Not authenticated" }

    try {
      const { error } = await supabase
        .from("chat_conversations")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id)

      if (error) throw error
      await fetchConversations()
      return { error: null }
    } catch (e) {
      return { error: (e as Error).message }
    }
  }

  return { conversations, loading, error, createConversation, deleteConversation, refetch: fetchConversations }
}

export function useMessages(conversationId: string | null) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { user } = useUser()
  const supabase = getSupabaseClient()

  const fetchMessages = useCallback(async () => {
    if (!user || !conversationId) {
      setMessages([])
      setLoading(false)
      return
    }

    try {
      const { data, error } = await supabase
        .from("chat_messages")
        .select("*")
        .eq("conversation_id", conversationId)
        .eq("user_id", user.id)
        .order("created_at", { ascending: true })

      if (error) throw error
      setMessages(data || [])
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setLoading(false)
    }
  }, [user, conversationId, supabase])

  useEffect(() => {
    fetchMessages()
  }, [fetchMessages])

  const sendMessage = async (role: "user" | "assistant" | "system", content: string, metadata?: Record<string, unknown>) => {
    if (!user || !conversationId) return { error: "Not authenticated or no conversation" }

    try {
      const { error } = await supabase
        .from("chat_messages")
        .insert({
          conversation_id: conversationId,
          user_id: user.id,
          role,
          content,
          metadata,
        })

      if (error) throw error
      await fetchMessages()
      return { error: null }
    } catch (e) {
      return { error: (e as Error).message }
    }
  }

  return { messages, loading, error, sendMessage, refetch: fetchMessages }
}

// ═══════════════════════════════════════════════════════════════════════════════
// WATCHLIST HOOKS
// ═══════════════════════════════════════════════════════════════════════════════

export function useWatchlist() {
  const [items, setItems] = useState<WatchlistItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { user } = useUser()
  const supabase = getSupabaseClient()

  const fetchWatchlist = useCallback(async () => {
    if (!user) {
      setItems([])
      setLoading(false)
      return
    }

    try {
      const { data, error } = await supabase
        .from("watchlists")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })

      if (error) throw error
      setItems(data || [])
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setLoading(false)
    }
  }, [user, supabase])

  useEffect(() => {
    fetchWatchlist()
  }, [fetchWatchlist])

  const addToWatchlist = async (item: Omit<WatchlistItem, "id" | "user_id" | "created_at">) => {
    if (!user) return { error: "Not authenticated" }

    try {
      const { error } = await supabase
        .from("watchlists")
        .upsert({
          ...item,
          user_id: user.id,
        })

      if (error) throw error
      await fetchWatchlist()
      return { error: null }
    } catch (e) {
      return { error: (e as Error).message }
    }
  }

  const removeFromWatchlist = async (id: string) => {
    if (!user) return { error: "Not authenticated" }

    try {
      const { error } = await supabase
        .from("watchlists")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id)

      if (error) throw error
      await fetchWatchlist()
      return { error: null }
    } catch (e) {
      return { error: (e as Error).message }
    }
  }

  const isInWatchlist = (assetType: "crypto" | "stock", symbol: string) => {
    return items.some(i => i.asset_type === assetType && i.symbol === symbol)
  }

  return { items, loading, error, addToWatchlist, removeFromWatchlist, isInWatchlist, refetch: fetchWatchlist }
}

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
