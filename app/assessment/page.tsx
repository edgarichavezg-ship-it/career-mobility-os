"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

const steps = [
  {
    title: "What's your educational background?",
    subtitle: "Help us understand your academic foundation",
    options: [
      "High School",
      "Bachelor's Degree",
      "Master's Degree",
      "MBA",
      "PhD",
      "Professional Certification",
    ],
  },

  {
    title: "Which industry are you targeting?",
    subtitle: "Select your primary career focus",
    options: [
      "Consulting",
      "Finance",
      "Technology",
      "Healthcare",
      "Strategy",
      "Entrepreneurship",
    ],
  },

  {
    title: "What is your experience level?",
    subtitle: "Help us personalize your opportunities",
    options: [
      "Student",
      "0-2 Years",
      "3-5 Years",
      "6-10 Years",
      "10+ Years",
    ],
  },

  {
    title: "Which region are you targeting?",
    subtitle: "Choose your preferred market",
    options: [
      "United States",
      "United Kingdom",
      "Europe",
      "Middle East",
      "Asia-Pacific",
      "Global Opportunities",
    ],
  },

  {
    title: "What matters most to you?",
    subtitle: "Select your highest priority",
    options: [
      "High Salary",
      "Visa Sponsorship",
      "Career Growth",
      "Work-Life Balance",
      "Prestige",
      "Entrepreneurial Opportunities",
    ],
  },
]

export default function AssessmentPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedOption, setSelectedOption] = useState("")

  const router = useRouter()

  const step = steps[currentStep]

  const progress = ((currentStep + 1) / steps.length) * 100

  function handleContinue() {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
      setSelectedOption("")
    } else {
      router.push('results')
    }
  }

  function handleBack() {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      setSelectedOption("")
    }
  }

  return (
    <main className="min-h-screen bg-[#f8f8fb] flex items-center justify-center px-6 py-10">
      
      <div className="w-full max-w-3xl">
        
        {/* Progress */}
        <div className="flex justify-between text-gray-500 mb-3">
          <span>
            Step {currentStep + 1} of {steps.length}
          </span>

          <span>{Math.round(progress)}%</span>
        </div>

        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Card */}
        <div className="mt-8 bg-white rounded-3xl border border-gray-200 shadow-lg p-10">
          
          <h1 className="text-4xl font-bold text-gray-900">
            {step.title}
          </h1>

          <p className="mt-3 text-gray-500 text-lg">
            {step.subtitle}
          </p>

          {/* Options */}
          <div className="mt-10 space-y-5">
            
            {step.options.map((option) => (
              <button
                key={option}
                onClick={() => setSelectedOption(option)}
                className={`w-full text-left border rounded-2xl px-6 py-5 text-xl font-medium transition
                  
                  ${
                    selectedOption === option
                      ? "border-purple-600 bg-purple-50 text-purple-700"
                      : "border-gray-300 hover:border-purple-400 hover:bg-purple-50"
                  }
                `}
              >
                {option}
              </button>
            ))}

          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-gray-200 flex items-center justify-between">
            
            <button
              onClick={handleBack}
              className={`text-lg ${
                currentStep === 0
                  ? "text-gray-300"
                  : "text-gray-500 hover:text-black"
              }`}
            >
              ← Back
            </button>

            <button
              onClick={handleContinue}
              disabled={!selectedOption}
              className={`px-8 py-4 rounded-2xl text-lg font-semibold transition
              
                ${
                  selectedOption
                    ? "bg-gradient-to-r from-blue-600 to-purple-700 text-white hover:scale-105"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }
              `}
            >
              {currentStep === steps.length - 1
                ? "Complete Assessment →"
                : "Continue →"}
            </button>

          </div>

        </div>

      </div>

    </main>
  )
}