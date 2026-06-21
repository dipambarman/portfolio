import { HeroTypography } from './HeroTypography';
import { HeroCTA } from './HeroCTA';

export function HeroOverlay() {
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
      <HeroTypography />
      <HeroCTA />
    </div>
  );
}
