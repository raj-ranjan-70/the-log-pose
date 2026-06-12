export default function BeachBackground() {
  return (
    <div className="fixed inset-0 w-full h-full -z-10 bg-gradient-to-br from-[#C5BAA5] via-[#DBCFB8] via-[#E9DDC6] to-[#FAF5EF] overflow-hidden select-none pointer-events-none">
      {/* Sandy Beach Baseline: Gradient from wet/damp sand to dry luxury sand */}

      {/* Permanent Deep Ocean Water (Top-Left) */}
      <div 
        className="absolute -left-[30vw] -top-[30vw] w-[120vw] h-[120vh] bg-gradient-to-br from-[#066B56]/35 via-[#0C9873]/20 via-[#00FA9A]/10 to-transparent border-b-[6px] border-white/25 blur-[3px] rounded-[48%_52%_40%_60%_/_52%_46%_54%_48%] animate-[ocean-tide_20s_infinite_ease-in-out] pointer-events-none" 
      />

      {/* Layered Animated Waves (Aerial View, washing top-left to bottom-right) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        
        {/* Wave 1: Slow, grand ocean swell */}
        <div className="absolute w-[300vw] h-[150vh] -left-[100vw] -top-[100vh] origin-top-left rotate-[-35deg]">
          <div 
            className="w-full h-full border-b-[14px] border-white/75 bg-gradient-to-t from-white/20 via-[#00FA9A]/6 to-transparent blur-[1px] shadow-[0_6px_18px_rgba(255,255,255,0.7),_inset_0_-4px_8px_rgba(255,255,255,0.5)] animate-[aerial-wave-wash_16s_infinite_ease-in-out]" 
          />
        </div>

        {/* Wave 2: Middle wave following with delay */}
        <div className="absolute w-[300vw] h-[150vh] -left-[100vw] -top-[100vh] origin-top-left rotate-[-35deg]">
          <div 
            className="w-full h-full border-b-[18px] border-white/60 bg-gradient-to-t from-white/15 via-[#4DFFB8]/8 to-transparent blur-[2px] shadow-[0_8px_24px_rgba(255,255,255,0.6),_inset_0_-6px_12px_rgba(255,255,255,0.4)] animate-[aerial-wave-wash_16s_infinite_ease-in-out] [animation-delay:5.3s]" 
          />
        </div>

        {/* Wave 3: Faster cresting ripple */}
        <div className="absolute w-[300vw] h-[150vh] -left-[100vw] -top-[100vh] origin-top-left rotate-[-35deg]">
          <div 
            className="w-full h-full border-b-[10px] border-white/85 bg-gradient-to-t from-white/25 via-[#A5FFD8]/4 to-transparent blur-[0.5px] shadow-[0_4px_12px_rgba(255,255,255,0.8),_inset_0_-3px_6px_rgba(255,255,255,0.6)] animate-[aerial-wave-wash_16s_infinite_ease-in-out] [animation-delay:10.6s]" 
          />
        </div>

      </div>
    </div>
  );
}
