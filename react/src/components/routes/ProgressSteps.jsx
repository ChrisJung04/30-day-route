const STEP_NAMES = ['Pick a trip type', 'Pick a region', 'Your 30-day route'];

// The progress bar across the top of the route finder. Earlier steps are
// marked done and the current one is highlighted.
// currentStep: 1, 2 or 3.
export default function ProgressSteps({ currentStep }) {
  return (
    <ol className="steps" aria-label="Progress">
      {STEP_NAMES.map((stepName, index) => {
        const stepNumber = index + 1;
        let className = '';
        if (stepNumber < currentStep) {
          className = 'done';
        } else if (stepNumber === currentStep) {
          className = 'current';
        }
        return (
          <li key={stepName} className={className} aria-current={stepNumber === currentStep ? 'step' : undefined}>
            Step {stepNumber}: {stepName}
          </li>
        );
      })}
    </ol>
  );
}
