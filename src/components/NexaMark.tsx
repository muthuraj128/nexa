import nexaLogo from '../assets/nexa-logo.png';

interface NexaMarkProps {
  className?: string;
}

export function NexaMark({ className = 'h-5 w-5' }: NexaMarkProps) {
  return (
    <img
      src={nexaLogo}
      alt="NEXA"
      className={`object-contain ${className}`}
    />
  );
}
