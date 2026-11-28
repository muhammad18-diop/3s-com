const metrics = [
  {
    id: "projets-livres",
    value: "+500",
    label: "Supports & projets livrés",
    description:
      "Papeterie, enseignes, tenues personnalisées et dispositifs événementiels réalisés pour nos clients.",
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
        />
      </svg>
    ),
  },
  {
    id: "delais-production",
    value: "24h – 72h",
    label: "Délais réactifs selon support",
    description:
      "Traitement rapide des impressions urgentes et plannings clairs pour vos lancements ou événements.",
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    id: "controle-bat",
    value: "100 %",
    label: "Vérification avant tirage",
    description:
      "Contrôle des fichiers, formats, couleurs et marquages afin de sécuriser chaque commande.",
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    id: "livraison-directe",
    value: "Sur site",
    label: "Livraison & accompagnement",
    description:
      "Remise directe dans vos locaux ou sur le lieu de votre événement avec suivi du début à la fin.",
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"
        />
      </svg>
    ),
  },
];

export default function RealisationsMetrics() {
  return (
    <section className="border-t border-gray-200 bg-gray-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* HEADER */}
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
            Repères de production
          </p>

          <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
            Une organisation pensée pour
            <span className="text-[#243C91]"> respecter vos échéances.</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600">
            De la préparation graphique jusqu'à la livraison finale,{" "}
            <strong className="font-semibold text-gray-900">
              3S COM & SERVICES
            </strong>{" "}
            structure chaque étape pour garantir régularité et fiabilité.
          </p>
        </div>

        {/* METRICS GRID */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-7 transition duration-200 hover:-translate-y-1 hover:border-[#243C91]/40 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-3xl font-bold tracking-tight text-[#243C91]">
                    {item.value}
                  </span>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#243C91]/10 text-[#243C91] transition duration-200 group-hover:bg-[#243C91] group-hover:text-white">
                    {item.icon}
                  </div>
                </div>

                <h3 className="mt-5 text-base font-bold text-gray-900">
                  {item.label}
                </h3>

                <p className="mt-2.5 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 h-1 w-10 rounded-full bg-gray-200 transition-all duration-200 group-hover:w-16 group-hover:bg-[#243C91]" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}