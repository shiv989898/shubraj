export default function PageTransition({ state, targetWorld, label }) {
  // state: 'idle' | 'entering' | 'exiting'
  if (state === 'idle') return null;

  const isSilver = targetWorld === 'silver';

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center pointer-events-none ${
        isSilver
          ? 'bg-[#07111F] bg-midnight-velvet-radial text-[#E6EDF5]'
          : 'bg-[#123325] bg-emerald-velvet-radial text-[#F4EFE4]'
      } ${state === 'entering' ? 'animate-sweep-in' : 'animate-sweep-out'}`}
    >
      <div
        className={`flex flex-col items-center transition-opacity duration-200 ${
          state === 'entering' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span
          className={`eyebrow ${
            isSilver ? 'text-[#A8BBD1]' : 'text-[#E4B94F]'
          }`}
        >
          {isSilver ? 'Sylvara By SRJ' : 'Shubhraj Jewels'}
        </span>
        <span
          className={`mt-2 font-serif text-4xl font-normal italic sm:text-5xl ${
            isSilver ? 'text-silver-gradient' : 'text-gold-gradient'
          }`}
        >
          {label}
        </span>
        <div
          className={`mt-4 h-[1px] w-28 ${
            isSilver ? 'bg-[#CBD5E1]/50' : 'bg-[#D8A636]/60'
          }`}
        />
      </div>
    </div>
  );
}
