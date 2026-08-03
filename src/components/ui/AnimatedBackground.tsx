export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-radial-fade" />
      <div className="absolute -top-40 left-1/4 h-[420px] w-[420px] rounded-full bg-brand-indigo/30 blur-[120px] animate-float" />
      <div
        className="absolute top-20 right-1/4 h-[380px] w-[380px] rounded-full bg-brand-cyan/20 blur-[120px] animate-float"
        style={{ animationDelay: "1.5s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[320px] w-[320px] rounded-full bg-brand-violet/20 blur-[110px] animate-float"
        style={{ animationDelay: "3s" }}
      />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
    </div>
  );
}
