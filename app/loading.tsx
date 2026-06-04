import { ECMark } from '@/components/EnvyLogo';

export default function Loading() {
  return (
    <div className="grid min-h-screen place-items-center bg-ink">
      <div className="h-20 w-20 animate-emberPulse">
        <ECMark />
      </div>
    </div>
  );
}
