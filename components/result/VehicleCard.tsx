import type { Vehicle } from '@/lib/types';
import { formatRegnrDisplay } from '@/lib/validation';

export default function VehicleCard({ regnr, vehicle }: { regnr: string; vehicle: Vehicle }) {
  return (
    <div className="bg-ink text-white rounded-card overflow-hidden">
      <div className="grid md:grid-cols-[auto_1fr_auto] gap-6 items-center p-8">
        <div className="w-36 h-24 bg-white/5 rounded-2xl flex items-center justify-center text-4xl">
          🚗
        </div>
        <div>
          <div className="text-xs text-white/40 uppercase tracking-widest mb-1">Regnr</div>
          <div className="regnr-input text-3xl font-bold text-white mb-3">
            {formatRegnrDisplay(regnr)}
          </div>
          <div className="h-archivo text-3xl">
            {vehicle.make} {vehicle.model}
            <span className="text-mute font-normal ml-2">· {vehicle.year}</span>
          </div>
          <div className="text-sm text-white/60 mt-1">
            {vehicle.fuel} · Max släpvikt {vehicle.towingCapacityKg.toLocaleString('sv-SE')} kg
          </div>
        </div>
        <div className="md:text-right">
          <span className="inline-flex items-center gap-2 bg-speedy text-white text-sm font-bold uppercase tracking-wider rounded-full px-4 py-2">
            ✓ Vi har dragkrok som passar
          </span>
        </div>
      </div>
    </div>
  );
}
