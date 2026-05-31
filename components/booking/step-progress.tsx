import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const steps = [
  { num: 1, label: "Review Trip" },
  { num: 2, label: "Driver Details" },
  { num: 3, label: "Extras & Insurance" },
  { num: 4, label: "Payment" },
  { num: 5, label: "Confirmation" },
];

interface StepProgressProps {
  currentStep: number;
}

export function StepProgress({ currentStep }: StepProgressProps) {
  const progress = ((currentStep - 1) / (steps.length - 1)) * 100;

  return (
    <div className="mb-8">
      <Progress value={progress} className="mb-4" aria-label={`Step ${currentStep} of ${steps.length}`} />
      <div className="hidden justify-between md:flex">
        {steps.map((step) => (
          <div
            key={step.num}
            className={cn(
              "flex flex-col items-center text-xs",
              step.num <= currentStep ? "text-accent" : "text-slate-400"
            )}
          >
            <div
              className={cn(
                "mb-1 flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold",
                step.num <= currentStep
                  ? "bg-accent text-white"
                  : "bg-slate-100 text-slate-400"
              )}
            >
              {step.num}
            </div>
            {step.label}
          </div>
        ))}
      </div>
      <p className="text-center text-sm font-medium text-navy md:hidden">
        Step {currentStep} of {steps.length}: {steps[currentStep - 1]?.label}
      </p>
    </div>
  );
}
