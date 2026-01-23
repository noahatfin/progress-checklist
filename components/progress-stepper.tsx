"use client"

import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

export type StepStatus = "done" | "in-progress" | "missing"

export interface Step {
  label: string
  status: StepStatus
}

interface ProgressStepperProps {
  steps: Step[]
  className?: string
}

export function ProgressStepper({ steps, className }: ProgressStepperProps) {
  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-start">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-1 items-start last:flex-none">
            {/* Step indicator */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="relative">
                {step.status === "in-progress" && (
                  <div className="absolute -inset-1 rounded-full bg-sky-400/40 animate-ping" />
                )}
                <div
                  className={cn(
                    "relative flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-medium transition-all duration-300",
                    step.status === "done" && "bg-emerald-500 text-white",
                    step.status === "in-progress" && "bg-sky-500 text-white",
                    step.status === "missing" && "bg-muted text-muted-foreground"
                  )}
                >
                  {step.status === "done" ? (
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>
              </div>
              <span
                className={cn(
                  "text-[11px] font-medium whitespace-nowrap",
                  step.status === "done" && "text-emerald-600",
                  step.status === "in-progress" && "text-sky-600",
                  step.status === "missing" && "text-muted-foreground"
                )}
              >
                {step.label}
              </span>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div className="relative mt-3 mx-1 h-[2px] flex-1 bg-muted">
                <div
                  className={cn(
                    "absolute inset-y-0 left-0 transition-all duration-300",
                    step.status === "done" && "w-full bg-emerald-500",
                    step.status === "in-progress" && "w-1/2 bg-sky-500",
                    step.status === "missing" && "w-0"
                  )}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
