import { useRef } from "react";

export default function GradientButton() {
  const gradientRef = useRef(null);

  const handleMouseMove = (e) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left; // X inside button
    const y = e.clientY - rect.top; // Y inside button
    if (gradientRef.current) {
      gradientRef.current.style.setProperty("--x", `${x}px`);
      gradientRef.current.style.setProperty("--y", `${y}px`);
      gradientRef.current.style.opacity = 0.7; // show gradient
    }
  };

  const handleMouseLeave = () => {
    if (gradientRef.current) {
      gradientRef.current.style.opacity = 0; // hide gradient
    }
  };

  return (
    <button
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full py-2 px-6 rounded-full overflow-hidden text-white font-semibold bg-gradient-to-r from-rose-600 to-pink-600"
    >
      <span className="relative z-10">Reserve</span>
      <span
        ref={gradientRef}
        className="absolute top-0 left-0 w-full h-full rounded-full pointer-events-none transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle at var(--x) var(--y), rgba(255,0,0,0.9), transparent 60%)",
          opacity: 0,
        }}
      ></span>
    </button>
  );
}
