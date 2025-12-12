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

import { Suspense, useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Loader2, CheckCircle2, XCircle, AlertCircle } from "lucide-react"
import { useAuth } from "@/components/auth/auth-provider"

function JoinTeamContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, loading: authLoading } = useAuth()
  const [status, setStatus] = useState<"loading" | "success" | "error" | "no-token">("loading")
  const [message, setMessage] = useState("")
  const [teamName, setTeamName] = useState("")

  const token = searchParams.get("token")

  useEffect(() => {
    if (authLoading) return

    if (!token) {
      setStatus("no-token")
      setMessage("No invitation token provided")
      return
    }

    if (!user) {
      router.push(`/auth/login?redirect=/teams/join?token=${token}`)
      return
    }

    const acceptInvite = async () => {
      try {
        const response = await fetch("/api/teams/join", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || "Failed to join team")
        }

        setTeamName(data.team.name)
        setMessage(data.message)
        setStatus("success")

        setTimeout(() => {
          router.push("/teams")
        }, 2000)
      } catch (err) {
        setMessage((err as Error).message)
        setStatus("error")
      }
    }

    acceptInvite()
  }, [token, user, authLoading, router])

  return (
    <Card className="bg-gray-900/50 border-gray-700 p-8 max-w-md w-full text-center">
      {status === "loading" && (
        <>
          <Loader2 className="h-16 w-16 text-cyan-500 mx-auto animate-spin mb-4" />
          <h2 className="text-xl font-semibold mb-2">Joining Team...</h2>
          <p className="text-gray-400">Please wait while we process your invitation</p>
        </>
      )}

      {status === "success" && (
        <>
          <div className="inline-block p-4 rounded-full bg-green-500/20 mb-4">
            <CheckCircle2 className="h-16 w-16 text-green-500" />
          </div>
          <h2 className="text-xl font-semibold mb-2">Welcome to {teamName}!</h2>
          <p className="text-gray-400 mb-4">{message}</p>
          <p className="text-sm text-gray-500">Redirecting to your teams...</p>
        </>
      )}

      {status === "error" && (
        <>
          <div className="inline-block p-4 rounded-full bg-red-500/20 mb-4">
            <XCircle className="h-16 w-16 text-red-500" />
          </div>
          <h2 className="text-xl font-semibold mb-2">Unable to Join</h2>
          <p className="text-gray-400 mb-6">{message}</p>
          <Button
            onClick={() => router.push("/teams")}
            className="bg-cyan-500 text-black"
          >
            Go to Teams
          </Button>
        </>
      )}

      {status === "no-token" && (
        <>
          <div className="inline-block p-4 rounded-full bg-yellow-500/20 mb-4">
            <AlertCircle className="h-16 w-16 text-yellow-500" />
          </div>
          <h2 className="text-xl font-semibold mb-2">Invalid Invitation</h2>
          <p className="text-gray-400 mb-6">{message}</p>
          <Button
            onClick={() => router.push("/teams")}
            className="bg-cyan-500 text-black"
          >
            Go to Teams
          </Button>
        </>
      )}
    </Card>
  )
}

export default function JoinTeamPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <Suspense fallback={
        <Card className="bg-gray-900/50 border-gray-700 p-8 max-w-md w-full text-center">
          <Loader2 className="h-16 w-16 text-cyan-500 mx-auto animate-spin mb-4" />
          <h2 className="text-xl font-semibold mb-2">Loading...</h2>
        </Card>
      }>
        <JoinTeamContent />
      </Suspense>
    </div>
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
