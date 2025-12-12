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

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Users,
  Plus,
  Settings,
  UserPlus,
  Crown,
  Shield,
  User,
  Eye,
  Loader2,
  Copy,
  Check,
  Trash2,
  LogOut,
} from "lucide-react"
import { useTeams } from "@/lib/teams/use-teams"
import { useAuth } from "@/components/auth/auth-provider"

const roleIcons = {
  owner: <Crown className="h-4 w-4 text-amber-500" />,
  admin: <Shield className="h-4 w-4 text-purple-500" />,
  member: <User className="h-4 w-4 text-cyan-500" />,
  viewer: <Eye className="h-4 w-4 text-gray-500" />,
}

const roleBadgeColors = {
  owner: "bg-amber-500/20 text-amber-500 border-amber-500/50",
  admin: "bg-purple-500/20 text-purple-500 border-purple-500/50",
  member: "bg-cyan-500/20 text-cyan-500 border-cyan-500/50",
  viewer: "bg-gray-500/20 text-gray-500 border-gray-500/50",
}

export default function TeamsPage() {
  const { user } = useAuth()
  const {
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
  } = useTeams()

  const [newTeamName, setNewTeamName] = useState("")
  const [inviteEmail, setInviteEmail] = useState("")
  const [inviteRole, setInviteRole] = useState("member")
  const [isCreating, setIsCreating] = useState(false)
  const [isInviting, setIsInviting] = useState(false)
  const [copied, setCopied] = useState(false)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [showInviteDialog, setShowInviteDialog] = useState(false)

  const handleCreateTeam = async () => {
    if (!newTeamName.trim()) return
    setIsCreating(true)
    const team = await createTeam(newTeamName)
    if (team) {
      setNewTeamName("")
      setShowCreateDialog(false)
      selectTeam(team.id)
    }
    setIsCreating(false)
  }

  const handleInvite = async () => {
    if (!inviteEmail.trim()) return
    setIsInviting(true)
    const success = await inviteMember(inviteEmail, inviteRole)
    if (success) {
      setInviteEmail("")
      setShowInviteDialog(false)
    }
    setIsInviting(false)
  }

  const copyInviteLink = () => {
    if (!currentTeam) return
    // In production, generate a proper invite link
    navigator.clipboard.writeText(
      `${window.location.origin}/teams/join?team=${currentTeam.id}`
    )
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Teams</h1>
            <p className="text-gray-400">
              Manage your teams and collaborate on quantum strategies
            </p>
          </div>

          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-cyan-500 to-purple-500 text-black">
                <Plus className="h-4 w-4 mr-2" />
                Create Team
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-gray-900 border-gray-700">
              <DialogHeader>
                <DialogTitle>Create New Team</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <Input
                  placeholder="Team name"
                  value={newTeamName}
                  onChange={(e) => setNewTeamName(e.target.value)}
                  className="bg-black/50 border-gray-700"
                />
                <Button
                  onClick={handleCreateTeam}
                  disabled={isCreating || !newTeamName.trim()}
                  className="w-full bg-cyan-500 text-black"
                >
                  {isCreating ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    "Create Team"
                  )}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400">
            {error}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Team List */}
          <div className="lg:col-span-1 space-y-4">
            <h2 className="text-lg font-semibold text-gray-300">Your Teams</h2>

            {teams.length === 0 ? (
              <Card className="bg-gray-900/50 border-gray-700 p-6 text-center">
                <Users className="h-12 w-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400">No teams yet</p>
                <p className="text-sm text-gray-500 mt-1">
                  Create a team or join one via invitation
                </p>
              </Card>
            ) : (
              teams.map((team) => (
                <Card
                  key={team.id}
                  className={`bg-gray-900/50 p-4 cursor-pointer transition-all ${
                    currentTeam?.id === team.id
                      ? "border-cyan-500"
                      : "border-gray-700 hover:border-gray-600"
                  }`}
                  onClick={() => selectTeam(team.id)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{team.name}</h3>
                      <p className="text-sm text-gray-400">
                        {team.memberCount} member{team.memberCount !== 1 ? "s" : ""}
                      </p>
                    </div>
                    {team.owner_id === user?.id && (
                      <Badge variant="outline" className={roleBadgeColors.owner}>
                        Owner
                      </Badge>
                    )}
                  </div>
                </Card>
              ))
            )}
          </div>

          {/* Team Details */}
          <div className="lg:col-span-2">
            {currentTeam ? (
              <Card className="bg-gray-900/50 border-gray-700">
                {/* Team Header */}
                <div className="p-6 border-b border-gray-700">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold">{currentTeam.name}</h2>
                      <p className="text-gray-400">
                        Created{" "}
                        {new Date(currentTeam.created_at).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Dialog open={showInviteDialog} onOpenChange={setShowInviteDialog}>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="border-gray-600">
                            <UserPlus className="h-4 w-4 mr-2" />
                            Invite
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-gray-900 border-gray-700">
                          <DialogHeader>
                            <DialogTitle>Invite Team Member</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4 pt-4">
                            <Input
                              type="email"
                              placeholder="Email address"
                              value={inviteEmail}
                              onChange={(e) => setInviteEmail(e.target.value)}
                              className="bg-black/50 border-gray-700"
                            />
                            <Select value={inviteRole} onValueChange={setInviteRole}>
                              <SelectTrigger className="bg-black/50 border-gray-700">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="bg-gray-900 border-gray-700">
                                <SelectItem value="admin">Admin</SelectItem>
                                <SelectItem value="member">Member</SelectItem>
                                <SelectItem value="viewer">Viewer</SelectItem>
                              </SelectContent>
                            </Select>
                            <Button
                              onClick={handleInvite}
                              disabled={isInviting || !inviteEmail.trim()}
                              className="w-full bg-cyan-500 text-black"
                            >
                              {isInviting ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                "Send Invitation"
                              )}
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>

                      <Button
                        variant="outline"
                        className="border-gray-600"
                        onClick={copyInviteLink}
                      >
                        {copied ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Members List */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Members</h3>
                  <div className="space-y-3">
                    {currentTeam.members.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-black/30"
                      >
                        <div className="flex items-center gap-3">
                          {roleIcons[member.role as keyof typeof roleIcons]}
                          <div>
                            <p className="font-medium">
                              {member.user_id === user?.id ? "You" : member.user_id}
                            </p>
                            <p className="text-sm text-gray-500">
                              Joined{" "}
                              {member.joined_at
                                ? new Date(member.joined_at).toLocaleDateString()
                                : "N/A"}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className={roleBadgeColors[member.role as keyof typeof roleBadgeColors]}>
                            {member.role}
                          </Badge>

                          {currentTeam.owner_id === user?.id &&
                            member.user_id !== user?.id && (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-red-500 hover:bg-red-500/10"
                                onClick={() => removeMember(member.user_id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Team Actions */}
                <div className="p-6 border-t border-gray-700 flex justify-between">
                  {currentTeam.owner_id !== user?.id && (
                    <Button
                      variant="outline"
                      className="border-yellow-500/50 text-yellow-500 hover:bg-yellow-500/10"
                      onClick={leaveTeam}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Leave Team
                    </Button>
                  )}

                  {currentTeam.owner_id === user?.id && (
                    <Button
                      variant="outline"
                      className="border-red-500/50 text-red-500 hover:bg-red-500/10"
                      onClick={deleteTeam}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Team
                    </Button>
                  )}
                </div>
              </Card>
            ) : (
              <Card className="bg-gray-900/50 border-gray-700 p-12 text-center">
                <Settings className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Select a Team</h3>
                <p className="text-gray-400">
                  Choose a team from the list to manage members and settings
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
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
