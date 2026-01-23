import { ProgressStepper, type Step } from "@/components/progress-stepper"

const steps: Step[] = [
  { label: "Plan", status: "done" },
  { label: "Character Design", status: "in-progress" },
  { label: "Storyboard", status: "missing" },
  { label: "Generate Videos", status: "missing" },
  { label: "Final Results", status: "missing" },
]

export default function Page() {
  return (
    <main className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-8 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Progress Checklist
        </h2>
        <ProgressStepper steps={steps} />
      </div>
    </main>
  )
}
