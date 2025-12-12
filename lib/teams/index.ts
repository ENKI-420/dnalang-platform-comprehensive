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
 *  Team Management Library
 *  Multi-user platform support for DNALang
 * ═══════════════════════════════════════════════════════════════════════════════
 */

import { createServerSupabaseClient } from "@/lib/supabase/server"
import type { Team, TeamMember, TeamInvitation } from "@/lib/supabase/types"
import { randomBytes } from "crypto"

export type TeamRole = "owner" | "admin" | "member" | "viewer"

export interface TeamWithMembers extends Team {
  members: TeamMember[]
  memberCount: number
}

/**
 * Create a new team/organization
 */
export async function createTeam(
  name: string,
  ownerId: string
): Promise<Team> {
  const supabase = await createServerSupabaseClient()

  // Generate slug from name
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

  // Check if slug exists
  const { data: existing } = await supabase
    .from("teams")
    .select("id")
    .eq("slug", slug)
    .single()

  const finalSlug = existing ? `${slug}-${Date.now()}` : slug

  // Create team
  const { data: team, error } = await supabase
    .from("teams")
    .insert({
      name,
      slug: finalSlug,
      owner_id: ownerId,
      settings: {
        allowInvites: true,
        defaultRole: "member",
      },
    })
    .select()
    .single()

  if (error) throw error

  // Add owner as team member
  await supabase.from("team_members").insert({
    team_id: team.id,
    user_id: ownerId,
    role: "owner",
    joined_at: new Date().toISOString(),
  })

  return team
}

/**
 * Get user's teams
 */
export async function getUserTeams(userId: string): Promise<TeamWithMembers[]> {
  const supabase = await createServerSupabaseClient()

  const { data: memberships } = await supabase
    .from("team_members")
    .select("team_id, role")
    .eq("user_id", userId)

  if (!memberships?.length) return []

  const teamIds = memberships.map((m) => m.team_id)

  const { data: teams } = await supabase
    .from("teams")
    .select("*")
    .in("id", teamIds)

  if (!teams) return []

  // Get member counts
  const result: TeamWithMembers[] = []

  for (const team of teams) {
    const { data: members, count } = await supabase
      .from("team_members")
      .select("*", { count: "exact" })
      .eq("team_id", team.id)

    result.push({
      ...team,
      members: members || [],
      memberCount: count || 0,
    })
  }

  return result
}

/**
 * Get team by ID
 */
export async function getTeam(teamId: string): Promise<TeamWithMembers | null> {
  const supabase = await createServerSupabaseClient()

  const { data: team } = await supabase
    .from("teams")
    .select("*")
    .eq("id", teamId)
    .single()

  if (!team) return null

  const { data: members, count } = await supabase
    .from("team_members")
    .select("*", { count: "exact" })
    .eq("team_id", teamId)

  return {
    ...team,
    members: members || [],
    memberCount: count || 0,
  }
}

/**
 * Invite user to team
 */
export async function inviteToTeam(
  teamId: string,
  email: string,
  role: TeamRole,
  invitedBy: string
): Promise<TeamInvitation> {
  const supabase = await createServerSupabaseClient()

  // Generate secure token
  const token = randomBytes(32).toString("hex")

  // Expires in 7 days
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()

  const { data: invitation, error } = await supabase
    .from("team_invitations")
    .insert({
      team_id: teamId,
      email,
      role: role === "owner" ? "admin" : role,
      token,
      expires_at: expiresAt,
      invited_by: invitedBy,
    })
    .select()
    .single()

  if (error) throw error

  return invitation
}

/**
 * Accept team invitation
 */
export async function acceptInvitation(
  token: string,
  userId: string
): Promise<{ team: Team; member: TeamMember }> {
  const supabase = await createServerSupabaseClient()

  // Find invitation
  const { data: invitation } = await supabase
    .from("team_invitations")
    .select("*")
    .eq("token", token)
    .is("accepted_at", null)
    .single()

  if (!invitation) {
    throw new Error("Invalid or expired invitation")
  }

  if (new Date(invitation.expires_at) < new Date()) {
    throw new Error("Invitation has expired")
  }

  // Add user to team
  const { data: member, error: memberError } = await supabase
    .from("team_members")
    .insert({
      team_id: invitation.team_id,
      user_id: userId,
      role: invitation.role,
      invited_by: invitation.invited_by,
      invited_at: invitation.created_at,
      joined_at: new Date().toISOString(),
    })
    .select()
    .single()

  if (memberError) throw memberError

  // Mark invitation as accepted
  await supabase
    .from("team_invitations")
    .update({ accepted_at: new Date().toISOString() })
    .eq("id", invitation.id)

  // Get team
  const { data: team } = await supabase
    .from("teams")
    .select("*")
    .eq("id", invitation.team_id)
    .single()

  return { team: team!, member }
}

/**
 * Remove member from team
 */
export async function removeMember(
  teamId: string,
  userId: string
): Promise<void> {
  const supabase = await createServerSupabaseClient()

  // Check if user is owner
  const { data: team } = await supabase
    .from("teams")
    .select("owner_id")
    .eq("id", teamId)
    .single()

  if (team?.owner_id === userId) {
    throw new Error("Cannot remove team owner")
  }

  await supabase
    .from("team_members")
    .delete()
    .eq("team_id", teamId)
    .eq("user_id", userId)
}

/**
 * Update member role
 */
export async function updateMemberRole(
  teamId: string,
  userId: string,
  role: TeamRole
): Promise<void> {
  const supabase = await createServerSupabaseClient()

  if (role === "owner") {
    throw new Error("Cannot assign owner role")
  }

  await supabase
    .from("team_members")
    .update({ role })
    .eq("team_id", teamId)
    .eq("user_id", userId)
}

/**
 * Check if user has permission in team
 */
export async function hasTeamPermission(
  teamId: string,
  userId: string,
  requiredRole: TeamRole
): Promise<boolean> {
  const supabase = await createServerSupabaseClient()

  const roleHierarchy: Record<TeamRole, number> = {
    viewer: 0,
    member: 1,
    admin: 2,
    owner: 3,
  }

  const { data: member } = await supabase
    .from("team_members")
    .select("role")
    .eq("team_id", teamId)
    .eq("user_id", userId)
    .single()

  if (!member) return false

  return roleHierarchy[member.role as TeamRole] >= roleHierarchy[requiredRole]
}

/**
 * Delete team
 */
export async function deleteTeam(teamId: string, userId: string): Promise<void> {
  const supabase = await createServerSupabaseClient()

  // Verify ownership
  const { data: team } = await supabase
    .from("teams")
    .select("owner_id")
    .eq("id", teamId)
    .single()

  if (team?.owner_id !== userId) {
    throw new Error("Only the owner can delete the team")
  }

  // Delete all members
  await supabase.from("team_members").delete().eq("team_id", teamId)

  // Delete all invitations
  await supabase.from("team_invitations").delete().eq("team_id", teamId)

  // Delete team
  await supabase.from("teams").delete().eq("id", teamId)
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
