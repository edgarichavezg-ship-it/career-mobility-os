"use client"

import { useState } from "react"

export default function AssessmentPage() {
  const [step, setStep] = useState(1)

  const [selectedEducation, setSelectedEducation] = useState<string[]>([])

  const educationOptions = [
    "High School",
    "Bachelor's Degree",
    "Master's Degree",
    "MBA",
    "PhD",
    "Professional Certification",
  ]

  function toggleEducation(option: string) {
    if (selectedEducation.includes(option)) {
      setSelectedEducation(
        selectedEducation.filter((item) => item !== option)
      )
    } else {
      setSelectedEducation([...selectedEducation, option])
    }
  }

  const progress = (step / 5) * 100

  return (
    <main className="min-h-screen bg-[#f8f8fb] flex items-center justify-center px-6">
      
      <div className="w-full max-w-3xl">

        {/* Progress */}
        <div className="flex justify-between text-gray-500 mb-3">
          <span>Step {step} of 5</span>
          <span>{progress}%</span>
        </div>

        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Card */}
        <div className="mt-8 bg-white rounded-3xl border border-gray-200 shadow-lg p-10">

          {/* STEP 1 */}
          {step === 1 && (
            <>
              <h1 className="text-4xl font-bold text-gray-900">
                What's your educational background?
              </h1>

              <p className="mt-3 text-gray-500 text-lg">
                Select all that apply
              </p>

              <div className="mt-10 space-y-5">
                {educationOptions.map((option) => {
                  const selected =
                    selectedEducation.includes(option)

                  return (
                    <button
                      key={option}
                      onClick={() => toggleEducation(option)}
                      className={`w-full text-left border rounded-2xl px-6 py-5 text-xl font-medium transition ${
                        selected
                          ? "border-purple-600 bg-purple-50 text-purple-700"
                          : "border-gray-300 hover:border-purple-400"
                      }`}
                    >
                      {option}
                    </button>
                  )
                })}
              </div>
            </>
          )}

          {/* STEP 2 PLACEHOLDER */}
          {step === 2 && (
            <>
              <h1 className="text-4xl font-bold">
                How many years of work experience do you have?
              </h1>

              <p className="mt-3 text-gray-500 text-lg">
                Include internships and full-time roles
              </p>
            </>
          )}

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-gray-200 flex items-center justify-between">

            <button
              onClick={() => setStep(step - 1)}
              disabled={step === 1}
              className="text-gray-400 text-lg disabled:opacity-30"
            >
              ← Back
            </button>

            <button
              onClick={() => setStep(step + 1)}
              className="bg-gradient-to-r from-blue-600 to-purple-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:scale-105 transition"
            >
              Continue →
            </button>

          </div>

        </div>

      </div>

    </main>
  )
}