interface CharCounterProps {
  current: number;
  max: number;
  className?: string;
}

export default function CharCounter({
  current,
  max,
  className,
}: CharCounterProps) {
  return (
    <span className={`char-counter ${className ?? ''}`}>
      {current}/{max}
    </span>
  );
}
