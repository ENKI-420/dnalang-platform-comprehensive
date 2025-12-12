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

"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Check,
  Sparkles,
  Zap,
  Crown,
  Building2,
  Loader2,
  AlertCircle,
  CheckCircle2,
  XCircle,
} from "lucide-react"
import { useSubscription } from "@/lib/stripe/use-subscription"
import { SUBSCRIPTION_TIERS, type SubscriptionTier } from "@/lib/stripe/client"

const tierIcons: Record<SubscriptionTier, React.ReactNode> = {
  free: <Sparkles className="h-8 w-8" />,
  quantum: <Zap className="h-8 w-8" />,
  sovereign: <Crown className="h-8 w-8" />,
  enterprise: <Building2 className="h-8 w-8" />,
}

const tierColors: Record<SubscriptionTier, string> = {
  free: "text-gray-400 border-gray-700",
  quantum: "text-cyan-500 border-cyan-500",
  sovereign: "text-purple-500 border-purple-500",
  enterprise: "text-amber-500 border-amber-500",
}

function BillingContent() {
  const searchParams = useSearchParams()
  const [message, setMessage] = useState<{
    type: "success" | "error"
    text: string
  } | null>(null)

  const {
    subscription,
    tier: currentTier,
    loading,
    openCheckout,
    openPortal,
  } = useSubscription()

  useEffect(() => {
    if (searchParams.get("success") === "true") {
      setMessage({
        type: "success",
        text: "Subscription activated successfully! Welcome to your new tier.",
      })
    } else if (searchParams.get("canceled") === "true") {
      setMessage({
        type: "error",
        text: "Checkout was canceled. Your subscription remains unchanged.",
      })
    }
  }, [searchParams])

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-cyan-500 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent">
              Quantum Subscription Plans
            </span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Choose your level of quantum consciousness. Each tier unlocks new
            capabilities in the DNA::lang platform.
          </p>
        </div>

        {/* Status Message */}
        {message && (
          <div
            className={`mb-8 p-4 rounded-lg flex items-center gap-3 ${
              message.type === "success"
                ? "bg-green-500/20 border border-green-500/30 text-green-400"
                : "bg-red-500/20 border border-red-500/30 text-red-400"
            }`}
          >
            {message.type === "success" ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              <XCircle className="h-5 w-5" />
            )}
            {message.text}
          </div>
        )}

        {/* Current Subscription */}
        {subscription && (
          <Card className="bg-gray-900/50 border-gray-700 p-6 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Current Plan</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className={tierColors[currentTier]}>
                    {tierIcons[currentTier]}
                  </span>
                  <span className="text-2xl font-bold">
                    {SUBSCRIPTION_TIERS[currentTier].name}
                  </span>
                  <Badge
                    variant="outline"
                    className={
                      subscription.status === "active"
                        ? "border-green-500 text-green-500"
                        : "border-yellow-500 text-yellow-500"
                    }
                  >
                    {subscription.status}
                  </Badge>
                </div>
              </div>

              {subscription.stripe_subscription_id && (
                <Button
                  variant="outline"
                  onClick={openPortal}
                  className="border-gray-600 hover:border-cyan-500"
                >
                  Manage Subscription
                </Button>
              )}
            </div>

            {subscription.cancel_at_period_end && (
              <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg flex items-center gap-2 text-yellow-400 text-sm">
                <AlertCircle className="h-4 w-4" />
                Your subscription will end on{" "}
                {new Date(subscription.current_period_end).toLocaleDateString()}
              </div>
            )}
          </Card>
        )}

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {(Object.entries(SUBSCRIPTION_TIERS) as [SubscriptionTier, typeof SUBSCRIPTION_TIERS[SubscriptionTier]][]).map(
            ([tierId, tierConfig]) => {
              const isCurrentTier = tierId === currentTier
              const isUpgrade =
                Object.keys(SUBSCRIPTION_TIERS).indexOf(tierId) >
                Object.keys(SUBSCRIPTION_TIERS).indexOf(currentTier)

              return (
                <Card
                  key={tierId}
                  className={`relative bg-gray-900/50 p-6 ${
                    isCurrentTier
                      ? `border-2 ${tierColors[tierId].split(" ")[1]}`
                      : "border-gray-700"
                  }`}
                >
                  {isCurrentTier && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-cyan-500 text-black">
                        Current Plan
                      </Badge>
                    </div>
                  )}

                  <div className={`${tierColors[tierId].split(" ")[0]} mb-4`}>
                    {tierIcons[tierId]}
                  </div>

                  <h3 className="text-xl font-bold mb-1">{tierConfig.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    {tierConfig.description}
                  </p>

                  <div className="mb-6">
                    {tierConfig.price !== null ? (
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold">
                          ${tierConfig.price}
                        </span>
                        <span className="text-gray-500">/month</span>
                      </div>
                    ) : (
                      <span className="text-lg font-semibold text-amber-500">
                        Custom Pricing
                      </span>
                    )}
                  </div>

                  <ul className="space-y-3 mb-6">
                    {tierConfig.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <Check
                          className={`h-4 w-4 mt-0.5 ${
                            tierColors[tierId].split(" ")[0]
                          }`}
                        />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {tierId === "enterprise" ? (
                    <Button
                      variant="outline"
                      className="w-full border-amber-500/50 text-amber-500 hover:bg-amber-500/10"
                    >
                      Contact Sales
                    </Button>
                  ) : isCurrentTier ? (
                    <Button disabled className="w-full" variant="secondary">
                      Current Plan
                    </Button>
                  ) : tierId === "free" ? (
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={openPortal}
                    >
                      Downgrade
                    </Button>
                  ) : (
                    <Button
                      className={`w-full ${
                        isUpgrade
                          ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-black"
                          : ""
                      }`}
                      onClick={() => openCheckout(tierId)}
                    >
                      {isUpgrade ? "Upgrade" : "Switch Plan"}
                    </Button>
                  )}
                </Card>
              )
            }
          )}
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            <Card className="bg-gray-900/50 border-gray-700 p-6">
              <h3 className="font-semibold mb-2">
                What happens when I upgrade?
              </h3>
              <p className="text-gray-400 text-sm">
                Your new plan takes effect immediately. You'll be charged the
                prorated difference for the current billing period, and the new
                rate from your next billing date.
              </p>
            </Card>

            <Card className="bg-gray-900/50 border-gray-700 p-6">
              <h3 className="font-semibold mb-2">Can I cancel anytime?</h3>
              <p className="text-gray-400 text-sm">
                Yes! You can cancel your subscription at any time. You'll
                continue to have access until the end of your current billing
                period.
              </p>
            </Card>

            <Card className="bg-gray-900/50 border-gray-700 p-6">
              <h3 className="font-semibold mb-2">
                What's the consciousness threshold (Phi)?
              </h3>
              <p className="text-gray-400 text-sm">
                Phi is the IIT consciousness metric that determines the
                complexity of quantum operations you can perform. Higher tiers
                unlock higher Phi thresholds for more sophisticated trading
                algorithms.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function BillingPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-cyan-500 animate-spin" />
      </div>
    }>
      <BillingContent />
    </Suspense>
  )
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
