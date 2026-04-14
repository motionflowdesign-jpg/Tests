interface ProgressBarProps {
  current: number;
  total: number;
  correct: number;
}

export function ProgressBar({ current, total, correct }: ProgressBarProps) {
  const progress = ((current - 1) / total) * 100;
  const answered = current - 1;

  return (
    <div>
      <div className="flex items-center justify-between text-xs text-muted mb-2">
        <span>
          Progress: {answered}/{total} answered
        </span>
        <span className="text-success font-medium">
          {correct} correct
        </span>
      </div>
      <div className="h-2 bg-border rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-accent to-blue-400 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
