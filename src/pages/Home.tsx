import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { SYSTEM_DATA } from '@/lib/planets';
import { SolarSystem } from '@/components/SolarSystem';

function InfoRow({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between items-center py-3 border-b border-white/10 last:border-0">
      <span className="text-white/50 text-sm">{label}</span>
      <span className="text-white font-medium text-right">{value}</span>
    </div>
  );
}

function SpeedButton({ label, value, current, onClick }: { label: string, value: number, current: number, onClick: (v: number) => void }) {
  const active = current === value;
  return (
    <button
      onClick={() => onClick(value)}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
        active 
        ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.6)]' 
        : 'text-white/60 hover:text-white hover:bg-white/10'
      }`}
    >
      {label}
    </button>
  );
}

export default function Home() {
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [selectedPlanetId, setSelectedPlanetId] = useState<string | null>(null);

  const selectedPlanet = SYSTEM_DATA.find(p => p.id === selectedPlanetId);

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden bg-[#050714] text-white">
      <div className="absolute inset-0 z-0">
         <SolarSystem 
           speedMultiplier={speedMultiplier} 
           onSelectPlanet={setSelectedPlanetId} 
           selectedPlanetId={selectedPlanetId} 
         />
      </div>

      <div className="absolute top-6 left-6 z-10 pointer-events-none select-none">
        <h1 className="text-3xl sm:text-4xl font-bold font-['Space_Grotesk'] tracking-tight text-white/90">Solar System</h1>
        <p className="text-white/40 text-xs sm:text-sm mt-1 tracking-[0.2em] uppercase font-medium">Cinematic Simulation</p>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 w-full px-4">
        <div className="flex flex-wrap justify-center bg-[#050714]/60 backdrop-blur-xl border border-white/10 rounded-full p-1.5 items-center gap-1 shadow-[0_0_30px_rgba(0,0,0,0.8)]">
           <SpeedButton label="Pause" value={0} current={speedMultiplier} onClick={setSpeedMultiplier} />
           <SpeedButton label="1x" value={1} current={speedMultiplier} onClick={setSpeedMultiplier} />
           <SpeedButton label="5x" value={5} current={speedMultiplier} onClick={setSpeedMultiplier} />
           <SpeedButton label="50x" value={50} current={speedMultiplier} onClick={setSpeedMultiplier} />
        </div>
        <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase font-medium">Simulation Speed</p>
      </div>

      <AnimatePresence>
        {selectedPlanet && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="absolute top-0 right-0 h-full w-full sm:max-w-md bg-[#050714]/80 backdrop-blur-2xl border-l border-white/10 p-8 z-20 overflow-y-auto shadow-2xl"
          >
            <button 
              onClick={() => setSelectedPlanetId(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5 text-white/70" />
            </button>
            
            <div className="mt-8">
              <div 
                className="w-24 h-24 rounded-full mb-6 relative" 
                style={{ 
                  background: `radial-gradient(circle at 30% 30%, #ffffff 0%, ${selectedPlanet.color} 30%, #000000 100%)`, 
                  boxShadow: `0 0 40px ${selectedPlanet.color}40` 
                }} 
              >
                {selectedPlanet.ring && (
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[40%] border-4 border-[#ead6b8]/60 rounded-[50%] rotate-[15deg]"></div>
                )}
              </div>
              
              <h2 className="text-4xl font-['Space_Grotesk'] font-bold mb-1 text-white">{selectedPlanet.name}</h2>
              <div className="text-white/50 text-xs uppercase tracking-[0.2em] font-semibold mb-10">
                {selectedPlanet.type}
              </div>

              <div className="space-y-2 mb-10">
                <InfoRow label="Diameter" value={`${selectedPlanet.diameterKm.toLocaleString()} km`} />
                <InfoRow label="Distance from Sun" value={selectedPlanet.distanceAU === 0 ? 'Center' : `${selectedPlanet.distanceAU} AU`} />
                <InfoRow label="Orbital Period" value={selectedPlanet.orbitDays === 0 ? 'N/A' : `${selectedPlanet.orbitDays.toLocaleString()} days`} />
                <InfoRow label="Known Moons" value={selectedPlanet.moons.toString()} />
              </div>

              <div>
                <h3 className="text-white/40 text-xs uppercase tracking-[0.15em] font-semibold mb-5">Interesting Facts</h3>
                <ul className="space-y-4">
                  {selectedPlanet.facts.map((fact, idx) => (
                    <li key={idx} className="text-white/80 text-sm leading-relaxed flex items-start gap-3">
                       <span className="text-white/30 mt-0.5">•</span>
                       <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
