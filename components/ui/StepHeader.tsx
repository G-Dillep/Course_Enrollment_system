"use client"

interface StepHeaderProps {
  currentStep: "A" | "B" | "C"
  totalSteps: number
}

export default function StepHeader({ currentStep, totalSteps }: StepHeaderProps) {
  const stepNumber = currentStep === "A" ? 1 : currentStep === "B" ? 2 : 3
  const stepTitles = ["Basic Information", "Course Details", "Learning Preference"]
  const stepDescriptions = [
    "Let's begin with your basic information",
    "Tell us about your learning goals",
    "Choose your preferred learning format",
  ]

  return (
    <div className="mb-10">
      <div className="flex items-center justify-between mb-6 relative">
        {Array.from({ length: totalSteps }, (_, i) => {
          const step = i + 1
          const isActive = step === stepNumber
          const isCompleted = step < stepNumber
          const isUpcoming = step > stepNumber

          return (
            <div key={step} className="flex items-center relative z-10">
              <div className="flex flex-col items-center">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-500 relative"
                  style={{
                    backgroundColor: isCompleted ? "#58A6FF" : isActive ? "#F778BA" : "#161B22",
                    color: isCompleted || isActive ? "#FFFFFF" : "#C9D1D9",
                    border: isUpcoming ? "2px solid #58A6FF50" : "none",
                    boxShadow: isCompleted
                      ? "0 4px 12px rgba(88, 166, 255, 0.3)"
                      : isActive
                        ? "0 4px 12px rgba(247, 120, 186, 0.3)"
                        : "none",
                    transform: isActive || isCompleted ? "scale(1.1)" : "scale(1)",
                  }}
                >
                  {isCompleted ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : isActive ? (
                    <div className="w-3 h-3 bg-white rounded-full animate-bounce" />
                  ) : (
                    step
                  )}

                  {isActive && (
                    <div
                      className="absolute inset-0 rounded-full animate-ping"
                      style={{ backgroundColor: "#F778BA20" }}
                    />
                  )}
                </div>

                <div className="mt-3 text-center">
                  <div
                    className="text-sm font-medium transition-colors duration-300"
                    style={{
                      color: isActive ? "#FFFFFF" : isCompleted ? "#FFFFFF" : "#E6EDF3",
                    }}
                  >
                    {stepTitles[i]}
                  </div>
                  {isActive && (
                    <div className="text-xs mt-1 animate-fade-in" style={{ color: "#8B949E" }}>
                      Current Step
                    </div>
                  )}
                </div>
              </div>

              {i < totalSteps - 1 && (
                <div className="flex-1 mx-4 relative">
                  <div className="h-1 rounded-full" style={{ backgroundColor: "#30363D" }}>
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        background: step < stepNumber ? "linear-gradient(90deg, #58A6FF, #F778BA)" : "#30363D",
                        boxShadow: step < stepNumber ? "0 2px 4px rgba(88, 166, 255, 0.2)" : "none",
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="text-center space-y-3">
        <h3 className="text-2xl font-bold" style={{ color: "#FFFFFF" }}>
          {stepTitles[stepNumber - 1]}
        </h3>
        <p className="text-base leading-relaxed max-w-md mx-auto" style={{ color: "#8B949E" }}>
          {stepDescriptions[stepNumber - 1]}
        </p>
      </div>
    </div>
  )
}
