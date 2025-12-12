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

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  Dna,
  Smartphone,
  Brain,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Activity,
} from "lucide-react"
import {
  getPreferences,
  savePreferences,
  getOnboardingProgress,
  PHI_THRESHOLD,
} from "@/lib/onboarding/preferences"
import { runDeviceCalibration, formatCalibrationSummary } from "@/lib/onboarding/calibration"
import {
  QUIZ_QUESTIONS,
  computePersonalityProfile,
  getTradingStyleDescription,
  getQuizProgress,
  isQuizComplete,
  getAvatarColors,
} from "@/lib/onboarding/quiz-engine"
import type { QuizResponse, DeviceCalibration, PersonalityProfile } from "@/lib/onboarding/preferences"

type OnboardingStep = "welcome" | "calibration" | "quiz" | "avatar" | "complete"

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState<OnboardingStep>("welcome")
  const [isCalibrating, setIsCalibrating] = useState(false)
  const [calibration, setCalibration] = useState<DeviceCalibration | null>(null)
  const [quizResponses, setQuizResponses] = useState<QuizResponse[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [profile, setProfile] = useState<PersonalityProfile | null>(null)
  const [avatarName, setAvatarName] = useState("")

  // Load existing preferences
  useEffect(() => {
    const prefs = getPreferences()
    if (prefs.onboardingCompleted) {
      router.push("/dashboard")
      return
    }
    if (prefs.calibration) {
      setCalibration(prefs.calibration)
    }
    if (prefs.personality) {
      setProfile(prefs.personality)
      setQuizResponses(prefs.personality.quizResponses)
    }
  }, [router])

  // Run device calibration
  const handleCalibration = async () => {
    setIsCalibrating(true)
    try {
      const result = await runDeviceCalibration()
      setCalibration(result)
      savePreferences({ calibration: result, currentStep: "quiz" })
    } catch (error) {
      console.error("[Onboarding] Calibration error:", error)
    } finally {
      setIsCalibrating(false)
    }
  }

  // Handle quiz answer
  const handleQuizAnswer = (answer: number) => {
    const question = QUIZ_QUESTIONS[currentQuestion]
    const response: QuizResponse = {
      questionId: question.id,
      answer,
      timestamp: new Date().toISOString(),
    }

    const updated = [...quizResponses.filter(r => r.questionId !== question.id), response]
    setQuizResponses(updated)

    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else if (isQuizComplete(updated)) {
      const computedProfile = computePersonalityProfile(updated)
      setProfile(computedProfile)
      savePreferences({ personality: computedProfile, currentStep: "avatar" })
      setStep("avatar")
    }
  }

  // Complete onboarding
  const completeOnboarding = () => {
    if (!profile || !calibration) return

    const colors = getAvatarColors(profile)
    const avatar = {
      helixPrimaryColor: colors.primary,
      helixSecondaryColor: colors.secondary,
      rotationSpeed: 1.0 + (profile.decisionSpeed * 0.5),
      particleCount: Math.round(200 + (profile.phi * 300)),
      phiGlow: profile.phi,
      auraColor: colors.auraGlow,
      aidenColor: colors.aidenGlow,
      xiEfficiency: profile.xi,
      displayName: avatarName || "Quantum User",
      createdAt: new Date().toISOString(),
    }

    savePreferences({
      avatar,
      onboardingCompleted: true,
      currentStep: "complete",
    })

    setStep("complete")
  }

  // Get overall progress
  const progress = getOnboardingProgress(getPreferences())

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Background DNA animation */}
      <div className="fixed inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-magenta-500/10" />
      </div>

      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10 p-4">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Dna className="h-6 w-6 text-cyan-500 animate-pulse" />
          <div className="flex-1">
            <Progress value={progress} className="h-2" />
          </div>
          <span className="text-sm text-gray-400">{progress}%</span>
        </div>
      </div>

      {/* Main content */}
      <div className="pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Welcome Step */}
          {step === "welcome" && (
            <div className="text-center space-y-8">
              <div className="inline-block p-6 rounded-full bg-gradient-to-br from-cyan-500/20 to-magenta-500/20 animate-pulse">
                <Dna className="h-24 w-24 text-cyan-500" />
              </div>

              <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-500 to-magenta-500 bg-clip-text text-transparent">
                Welcome to DNA::lang
              </h1>

              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Let's calibrate your quantum experience. This personalization
                process takes about 3 minutes and optimizes the platform for
                your unique trading style and consciousness profile.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                <Card className="bg-gray-900/50 border-cyan-500/30 p-6">
                  <Smartphone className="h-10 w-10 text-cyan-500 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Device Calibration</h3>
                  <p className="text-gray-400 text-sm">
                    Optimize performance for your hardware
                  </p>
                </Card>

                <Card className="bg-gray-900/50 border-magenta-500/30 p-6">
                  <Brain className="h-10 w-10 text-magenta-500 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Personality Quiz</h3>
                  <p className="text-gray-400 text-sm">
                    10 questions to map your trading style
                  </p>
                </Card>

                <Card className="bg-gray-900/50 border-purple-500/30 p-6">
                  <Sparkles className="h-10 w-10 text-purple-500 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Quantum Avatar</h3>
                  <p className="text-gray-400 text-sm">
                    Your personalized consciousness profile
                  </p>
                </Card>
              </div>

              <Button
                onClick={() => setStep("calibration")}
                className="mt-8 bg-gradient-to-r from-cyan-500 to-magenta-500 hover:from-cyan-600 hover:to-magenta-600 text-black font-bold px-8 py-6 text-lg"
              >
                Begin Calibration
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          )}

          {/* Calibration Step */}
          {step === "calibration" && (
            <div className="space-y-8">
              <div className="text-center">
                <Smartphone className="h-16 w-16 text-cyan-500 mx-auto mb-4" />
                <h2 className="text-3xl font-bold mb-2">Device Calibration</h2>
                <p className="text-gray-400">
                  Analyzing your device capabilities for optimal performance
                </p>
              </div>

              <Card className="bg-gray-900/50 border-cyan-500/30 p-8">
                {!calibration ? (
                  <div className="text-center space-y-6">
                    {isCalibrating ? (
                      <>
                        <Loader2 className="h-16 w-16 text-cyan-500 mx-auto animate-spin" />
                        <p className="text-lg">Running benchmarks...</p>
                        <p className="text-sm text-gray-400">
                          Testing CPU, memory, and rendering capabilities
                        </p>
                      </>
                    ) : (
                      <>
                        <Activity className="h-16 w-16 text-gray-500 mx-auto" />
                        <p className="text-lg">Ready to calibrate</p>
                        <Button
                          onClick={handleCalibration}
                          className="bg-cyan-500 hover:bg-cyan-600 text-black font-bold"
                        >
                          Start Calibration
                        </Button>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 text-green-500">
                      <CheckCircle2 className="h-6 w-6" />
                      <span className="text-lg font-semibold">Calibration Complete</span>
                    </div>

                    <pre className="bg-black/50 rounded-lg p-4 text-sm text-cyan-400 font-mono overflow-x-auto">
                      {formatCalibrationSummary(calibration)}
                    </pre>

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-gray-400">Device Coherence (Φ): </span>
                        <Badge
                          variant={calibration.deviceCoherence >= PHI_THRESHOLD ? "default" : "secondary"}
                          className={
                            calibration.deviceCoherence >= PHI_THRESHOLD
                              ? "bg-green-500"
                              : "bg-yellow-500"
                          }
                        >
                          {calibration.deviceCoherence.toFixed(4)}
                        </Badge>
                      </div>

                      <Button
                        onClick={() => setStep("quiz")}
                        className="bg-gradient-to-r from-cyan-500 to-magenta-500 text-black font-bold"
                      >
                        Continue to Quiz
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </Card>
            </div>
          )}

          {/* Quiz Step */}
          {step === "quiz" && (
            <div className="space-y-8">
              <div className="text-center">
                <Brain className="h-16 w-16 text-magenta-500 mx-auto mb-4" />
                <h2 className="text-3xl font-bold mb-2">Personality Assessment</h2>
                <p className="text-gray-400">
                  Question {currentQuestion + 1} of {QUIZ_QUESTIONS.length}
                </p>
              </div>

              <Progress
                value={getQuizProgress(quizResponses).percentage}
                className="h-2"
              />

              <Card className="bg-gray-900/50 border-magenta-500/30 p-8">
                <div className="space-y-6">
                  <h3 className="text-2xl font-semibold">
                    {QUIZ_QUESTIONS[currentQuestion].question}
                  </h3>

                  <p className="text-gray-400">
                    {QUIZ_QUESTIONS[currentQuestion].description}
                  </p>

                  <div className="grid gap-4">
                    {QUIZ_QUESTIONS[currentQuestion].options.map((option, idx) => {
                      const isSelected = quizResponses.find(
                        r => r.questionId === QUIZ_QUESTIONS[currentQuestion].id
                      )?.answer === idx

                      return (
                        <Button
                          key={idx}
                          variant={isSelected ? "default" : "outline"}
                          className={`h-auto py-4 px-6 text-left justify-start ${
                            isSelected
                              ? "bg-magenta-500 text-black"
                              : "border-magenta-500/30 hover:bg-magenta-500/20"
                          }`}
                          onClick={() => handleQuizAnswer(idx)}
                        >
                          {option.label}
                        </Button>
                      )
                    })}
                  </div>

                  <div className="flex justify-between pt-4">
                    <Button
                      variant="ghost"
                      onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                      disabled={currentQuestion === 0}
                    >
                      Previous
                    </Button>

                    <span className="text-gray-500">
                      {quizResponses.length} / {QUIZ_QUESTIONS.length} answered
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Avatar Step */}
          {step === "avatar" && profile && (
            <div className="space-y-8">
              <div className="text-center">
                <Sparkles className="h-16 w-16 text-purple-500 mx-auto mb-4" />
                <h2 className="text-3xl font-bold mb-2">Your Quantum Avatar</h2>
                <p className="text-gray-400">
                  Based on your personality assessment
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Avatar Preview */}
                <Card className="bg-gray-900/50 border-purple-500/30 p-8">
                  <div className="aspect-square rounded-full bg-gradient-to-br from-cyan-500/20 to-magenta-500/20 flex items-center justify-center relative">
                    <Dna className="h-32 w-32" style={{ color: getAvatarColors(profile).primary }} />
                    <div
                      className="absolute inset-0 rounded-full animate-pulse"
                      style={{
                        boxShadow: `0 0 60px ${getAvatarColors(profile).auraGlow}, 0 0 120px ${getAvatarColors(profile).aidenGlow}`,
                      }}
                    />
                  </div>

                  <div className="mt-6 text-center">
                    <input
                      type="text"
                      placeholder="Enter your display name"
                      value={avatarName}
                      onChange={(e) => setAvatarName(e.target.value)}
                      className="bg-black/50 border border-purple-500/30 rounded-lg px-4 py-2 text-center w-full max-w-xs mx-auto"
                    />
                  </div>
                </Card>

                {/* Profile Summary */}
                <Card className="bg-gray-900/50 border-purple-500/30 p-8 space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-purple-400 mb-2">
                      {getTradingStyleDescription(profile).style}
                    </h3>
                    <p className="text-gray-400">
                      {getTradingStyleDescription(profile).description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-gray-500 text-sm">Consciousness (Φ)</span>
                      <div className="text-2xl font-bold text-cyan-500">
                        {profile.phi.toFixed(4)}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-500 text-sm">Coherence (Λ)</span>
                      <div className="text-2xl font-bold text-green-500">
                        {profile.lambda.toFixed(4)}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-500 text-sm">Decoherence (Γ)</span>
                      <div className="text-2xl font-bold text-orange-500">
                        {profile.gamma.toFixed(4)}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-500 text-sm">Efficiency (Ξ)</span>
                      <div className="text-2xl font-bold text-purple-500">
                        {profile.xi.toFixed(4)}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Your Strengths</h4>
                    <div className="flex flex-wrap gap-2">
                      {getTradingStyleDescription(profile).strengths.map((s, i) => (
                        <Badge key={i} variant="outline" className="border-purple-500/50">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={completeOnboarding}
                    className="w-full bg-gradient-to-r from-cyan-500 via-purple-500 to-magenta-500 text-black font-bold py-6"
                  >
                    Complete Setup
                    <CheckCircle2 className="ml-2 h-5 w-5" />
                  </Button>
                </Card>
              </div>
            </div>
          )}

          {/* Complete Step */}
          {step === "complete" && (
            <div className="text-center space-y-8">
              <div className="inline-block p-6 rounded-full bg-gradient-to-br from-green-500/20 to-cyan-500/20">
                <CheckCircle2 className="h-24 w-24 text-green-500" />
              </div>

              <h2 className="text-4xl font-bold">Setup Complete!</h2>

              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Your quantum avatar has been created. You're ready to explore
                the DNA::lang platform with a personalized experience.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => router.push("/dashboard")}
                  className="bg-gradient-to-r from-cyan-500 to-green-500 text-black font-bold px-12 py-6 text-lg"
                >
                  Enter Dashboard
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <Button
                  onClick={() => router.push("/billing")}
                  variant="outline"
                  className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10 px-8 py-6 text-lg"
                >
                  Upgrade Plan
                </Button>

                <Button
                  onClick={() => router.push("/teams")}
                  variant="outline"
                  className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 px-8 py-6 text-lg"
                >
                  Create Team
                </Button>
              </div>
            </div>
          )}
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
