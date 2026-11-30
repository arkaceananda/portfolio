import { useEffect, useState } from "react";

import BounceCards from "@/components/BounceCards";

const images = Array.from({ length: 10 }, (_, index) =>
  `/hobby/hobby-${String(index + 1).padStart(2, "0")}.webp`
);

export default function HobbyGallery() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 640px)");
    const update = (): void => setIsDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <div className="flex w-full flex-col items-center gap-6">
      {isDesktop ? (
        <BounceCards
          images={images}
          containerWidth={460}
          containerHeight={260}
          cardSize={140}
          spread={58}
          rotation={10}
          arc={0}
          pushDistance={110}
          hoverScale={1.06}
          bounciness={0.6}
          animationDelay={0.4}
          animationStagger={0.06}
          borderWidth={4}
          borderColor="#A0A0A0"
          radius={18}
          shadow
          enableHover
          className="max-w-full"
        />
      ) : (
        <div className="no-scrollbar flex w-full snap-x snap-mandatory gap-3 overflow-x-auto px-6 py-2">
          {images.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`Foto hobi ${index + 1}`}
              width={480}
              height={480}
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              className="aspect-square w-[72vw] max-w-[280px] shrink-0 snap-center rounded-xl border border-silver/20 object-cover"
            />
          ))}
        </div>
      )}

      <p className="font-mono text-xs text-silver-dim">
        Alam &amp; fotografi — sesekali mendaki saat ada kesempatan.
      </p>
    </div>
  );
}
