// A skin fade drawn as clipper guard steps: dense lines at the top thinning to bare skin.
export default function FadeBands({ steps = 7, className = "" }: { steps?: number; className?: string }) {
  return (
    <div aria-hidden="true" className={`flex flex-col text-blue ${className}`}>
      {Array.from({ length: steps }, (_, i) => {
        const width = Math.max(0, 7 * (1 - i / (steps - 1)));
        return (
          <div
            key={i}
            className="band flex-1"
            style={{
              animationDelay: `${i * 110}ms`,
              backgroundImage: width
                ? `repeating-linear-gradient(90deg, currentColor 0 ${width}px, transparent ${width}px 14px)`
                : undefined,
            }}
          />
        );
      })}
    </div>
  );
}
