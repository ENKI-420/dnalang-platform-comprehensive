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
 *  Subscription Hook
 *  Client-side subscription state management
 * ═══════════════════════════════════════════════════════════════════════════════
 */

"use client"

import { useState, useEffect, useCallback } from "react"
import { getSupabaseClient } from "@/lib/supabase/client"
import { SUBSCRIPTION_TIERS, type SubscriptionTier } from "./client"
import type { Subscription } from "@/lib/supabase/types"

export interface UseSubscriptionResult {
  subscription: Subscription | null
  tier: SubscriptionTier
  tierConfig: (typeof SUBSCRIPTION_TIERS)[SubscriptionTier]
  loading: boolean
  error: string | null
  isActive: boolean
  canAccessFeature: (feature: keyof (typeof SUBSCRIPTION_TIERS)["free"]["limits"]) => boolean
  getLimit: (feature: keyof (typeof SUBSCRIPTION_TIERS)["free"]["limits"]) => number | boolean
  openCheckout: (tier: SubscriptionTier) => Promise<void>
  openPortal: () => Promise<void>
  refresh: () => Promise<void>
}

export function useSubscription(): UseSubscriptionResult {
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const supabase = getSupabaseClient()

  const fetchSubscription = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        setSubscription(null)
        return
      }

      const { data, error: fetchError } = await supabase
        .from("subscriptions")
        .select("*")
        .eq("user_id", user.id)
        .single()

      if (fetchError && fetchError.code !== "PGRST116") {
        throw fetchError
      }

      setSubscription(data || null)
    } catch (err) {
      console.error("[useSubscription] Error:", err)
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    fetchSubscription()

    // Subscribe to realtime changes
    const channel = supabase
      .channel("subscription_changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "subscriptions",
        },
        () => {
          fetchSubscription()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase, fetchSubscription])

  const tier: SubscriptionTier = (subscription?.tier as SubscriptionTier) || "free"
  const tierConfig = SUBSCRIPTION_TIERS[tier]

  const isActive =
    subscription?.status === "active" || subscription?.status === "trialing"

  const canAccessFeature = useCallback(
    (feature: keyof (typeof SUBSCRIPTION_TIERS)["free"]["limits"]): boolean => {
      const limit = tierConfig.limits[feature]
      if (typeof limit === "boolean") return limit
      return limit === -1 || limit > 0
    },
    [tierConfig]
  )

  const getLimit = useCallback(
    (
      feature: keyof (typeof SUBSCRIPTION_TIERS)["free"]["limits"]
    ): number | boolean => {
      return tierConfig.limits[feature]
    },
    [tierConfig]
  )

  const openCheckout = useCallback(async (targetTier: SubscriptionTier) => {
    try {
      const response = await fetch("/api/subscription/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tier: targetTier }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to create checkout session")
      }

      if (data.url) {
        window.location.href = data.url
      }
    } catch (err) {
      console.error("[useSubscription] Checkout error:", err)
      setError((err as Error).message)
    }
  }, [])

  const openPortal = useCallback(async () => {
    try {
      const response = await fetch("/api/subscription/portal", {
        method: "POST",
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to create portal session")
      }

      if (data.url) {
        window.location.href = data.url
      }
    } catch (err) {
      console.error("[useSubscription] Portal error:", err)
      setError((err as Error).message)
    }
  }, [])

  return {
    subscription,
    tier,
    tierConfig,
    loading,
    error,
    isActive,
    canAccessFeature,
    getLimit,
    openCheckout,
    openPortal,
    refresh: fetchSubscription,
  }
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
