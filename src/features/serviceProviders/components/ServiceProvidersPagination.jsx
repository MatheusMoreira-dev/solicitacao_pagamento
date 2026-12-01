import { useEffect, useRef } from "react";
import ServiceProviderItem from "./ServiceProviderItem";
import { useServicesProviders } from "../hooks/useServiceProviders";

function ServiceProvidersPagination({ serviceProviders, onDelete, onEdit }) {
  const { loadMore } = useServicesProviders();

  const scrollRef = useRef(null);
  const loadMoreRef = useRef(null);

  // Impede novas cargas enquanto o sentinel
  // continuar dentro da área de interseção.
  const triggeredRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry.isIntersecting) {
          if (triggeredRef.current) return;

          triggeredRef.current = true;

          console.log("📦 Sentinel alcançado → carregando mais");

          loadMore();
        } else {
          // Só permite uma nova carga depois que
          // o sentinel sair da área.
          triggeredRef.current = false;

          console.log("⬆️ Sentinel saiu da área");
        }
      },
      {
        root: scrollRef.current,
        rootMargin: "0px",
      },
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [loadMore]);

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      <div
        ref={scrollRef}
        className="flex-1 min-h-0 overflow-y-auto scrollbar-thin scrollbar-thumb-tertiary"
      >
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-4 px-8 py-2">
          {serviceProviders.map((v) => (
            <ServiceProviderItem
              key={v.id}
              serviceProvider={v}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </div>

        <div ref={loadMoreRef} className="h-1" />
      </div>
    </div>
  );
}

export default ServiceProvidersPagination;
