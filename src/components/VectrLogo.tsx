export function VectrLogo({ className = 'h-6.5 sm:h-8 w-auto shrink-0' }: { className?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 sm:gap-2.5 select-none whitespace-nowrap" dir="ltr">
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* Outer octagonal tactical chamfer frame */}
        <path
          d="M11 2H37L46 11V37L37 46H11L2 37V11L11 2Z"
          fill="#11151C"
          stroke="#C8FF00"
          strokeWidth="2"
        />
        {/* TN-inspired kinetic rib blades forming the V emblem */}
        <path
          d="M11 14H17.5L24 30.5L30.5 14H37L27.2 36H20.8L11 14Z"
          fill="#F3F5F8"
        />
        {/* Volt vector slash & lower stabilizers */}
        <path d="M15 11H21L24 18.5L27 11H33L24 25L15 11Z" fill="#C8FF00" />
        <path d="M9 28L13.5 36H10.5L7.5 30.5L9 28Z" fill="#00E5FF" />
        <path d="M39 28L34.5 36H37.5L40.5 30.5L39 28Z" fill="#00E5FF" />
      </svg>
      <span className="font-display text-[13px] sm:text-lg font-extrabold tracking-tight text-[#F3F5F8]">
        VECTR<span className="text-[#C8FF00] ms-0.5 sm:ms-1">//213</span>
      </span>
    </span>
  );
}
