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
 *  Teams Hook
 *  Client-side team state management
 * ═══════════════════════════════════════════════════════════════════════════════
 */

"use client"

import { useState, useEffect, useCallback } from "react"
import { getSupabaseClient } from "@/lib/supabase/client"
import type { Team, TeamMember } from "@/lib/supabase/types"

export interface TeamWithMembers extends Team {
  members: TeamMember[]
  memberCount: number
}

export interface UseTeamsResult {
  teams: TeamWithMembers[]
  currentTeam: TeamWithMembers | null
  loading: boolean
  error: string | null
  createTeam: (name: string) => Promise<Team | null>
  selectTeam: (teamId: string) => void
  inviteMember: (email: string, role?: string) => Promise<boolean>
  removeMember: (memberId: string) => Promise<boolean>
  updateRole: (memberId: string, role: string) => Promise<boolean>
  leaveTeam: () => Promise<boolean>
  deleteTeam: () => Promise<boolean>
  refresh: () => Promise<void>
}

export function useTeams(): UseTeamsResult {
  const [teams, setTeams] = useState<TeamWithMembers[]>([])
  const [currentTeam, setCurrentTeam] = useState<TeamWithMembers | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const supabase = getSupabaseClient()

  const fetchTeams = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch("/api/teams")
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch teams")
      }

      setTeams(data.teams || [])

      // Restore selected team from localStorage
      const storedTeamId = localStorage.getItem("dnalang_current_team")
      if (storedTeamId) {
        const team = data.teams?.find((t: TeamWithMembers) => t.id === storedTeamId)
        if (team) {
          setCurrentTeam(team)
        }
      }
    } catch (err) {
      console.error("[useTeams] Error:", err)
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchTeams()
  }, [fetchTeams])

  const selectTeam = useCallback((teamId: string) => {
    const team = teams.find((t) => t.id === teamId)
    if (team) {
      setCurrentTeam(team)
      localStorage.setItem("dnalang_current_team", teamId)
    }
  }, [teams])

  const createTeam = useCallback(async (name: string): Promise<Team | null> => {
    try {
      setError(null)
      const response = await fetch("/api/teams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to create team")
      }

      await fetchTeams()
      return data.team
    } catch (err) {
      console.error("[useTeams] Create error:", err)
      setError((err as Error).message)
      return null
    }
  }, [fetchTeams])

  const inviteMember = useCallback(
    async (email: string, role = "member"): Promise<boolean> => {
      if (!currentTeam) return false

      try {
        setError(null)
        const response = await fetch(`/api/teams/${currentTeam.id}/invite`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, role }),
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || "Failed to send invitation")
        }

        return true
      } catch (err) {
        console.error("[useTeams] Invite error:", err)
        setError((err as Error).message)
        return false
      }
    },
    [currentTeam]
  )

  const removeMember = useCallback(
    async (memberId: string): Promise<boolean> => {
      if (!currentTeam) return false

      try {
        setError(null)
        const response = await fetch(
          `/api/teams/${currentTeam.id}/members/${memberId}`,
          { method: "DELETE" }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || "Failed to remove member")
        }

        await fetchTeams()
        return true
      } catch (err) {
        console.error("[useTeams] Remove error:", err)
        setError((err as Error).message)
        return false
      }
    },
    [currentTeam, fetchTeams]
  )

  const updateRole = useCallback(
    async (memberId: string, role: string): Promise<boolean> => {
      if (!currentTeam) return false

      try {
        setError(null)
        const response = await fetch(
          `/api/teams/${currentTeam.id}/members/${memberId}`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ role }),
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || "Failed to update role")
        }

        await fetchTeams()
        return true
      } catch (err) {
        console.error("[useTeams] Update role error:", err)
        setError((err as Error).message)
        return false
      }
    },
    [currentTeam, fetchTeams]
  )

  const leaveTeam = useCallback(async (): Promise<boolean> => {
    if (!currentTeam) return false

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) return false

    const success = await removeMember(user.id)
    if (success) {
      setCurrentTeam(null)
      localStorage.removeItem("dnalang_current_team")
    }
    return success
  }, [currentTeam, removeMember, supabase])

  const deleteTeam = useCallback(async (): Promise<boolean> => {
    if (!currentTeam) return false

    try {
      setError(null)
      const response = await fetch(`/api/teams/${currentTeam.id}`, {
        method: "DELETE",
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to delete team")
      }

      setCurrentTeam(null)
      localStorage.removeItem("dnalang_current_team")
      await fetchTeams()
      return true
    } catch (err) {
      console.error("[useTeams] Delete error:", err)
      setError((err as Error).message)
      return false
    }
  }, [currentTeam, fetchTeams])

  return {
    teams,
    currentTeam,
    loading,
    error,
    createTeam,
    selectTeam,
    inviteMember,
    removeMember,
    updateRole,
    leaveTeam,
    deleteTeam,
    refresh: fetchTeams,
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
