const pillars = [
  {
    title: "Conseil & Préparation des fichiers",
    description:
      "Notre équipe vous accompagne dès l'idée initiale : choix du grammage, format, technique de marquage et vérification de vos fichiers avant lancement.",
    badge: "Accompagnement dédié",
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
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
  {
    title: "Contrôle Qualité & Finitions",
    description:
      "Chaque commande fait l'objet d'une vérification rigoureuse (colorimétrie, découpe, couture ou assemblage) afin de vous garantir un rendu irréprochable.",
    badge: "Exigence professionnelle",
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
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
  },
  {
    title: "Livraison Rapide & Sécurisée",
    description:
      "Vos supports imprimés, enseignes ou articles personnalisés sont conditionnés avec soin et livrés directement dans vos locaux ou sur le lieu de votre événement.",
    badge: "Ponctualité garantie",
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

export default function ServicesDelivery() {
  return (
    <section className="border-t border-gray-200 bg-gray-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* HEADER */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
            Accompagnement & Livraison
          </p>

          <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
            De la commande à la livraison,
            <span className="text-[#243C91]"> nous gérons chaque étape.</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600">
            En tant qu'agence d'impression et de livraison, nous mettons tout en
            œuvre pour vous simplifier la logistique et respecter vos impératifs.
          </p>
        </div>

        {/* VISUAL BANNER */}
        <div className="mt-10 grid items-center gap-6 overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-xl lg:col-span-5">
            <img
              src="https://plus.unsplash.com/premium_photo-1663012862608-c78fe2759979?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="Livreur souriant portant un carton près d'un utilitaire chargé de colis"
              className="h-52 w-full object-cover sm:h-60"
            />
          </div>

          <div className="lg:col-span-7 lg:px-2">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#243C91]">
              Logistique & remise sur site
            </p>
            <h3 className="mt-2 text-xl font-bold text-gray-900 sm:text-2xl">
              Préparation soignée et acheminement vers vos locaux ou événements
            </h3>
            <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
              Chaque lot est contrôlé, protégé et remis selon votre planning à
              Sébikotane, dans la région de Dakar ou vers vos points de
              distribution.
            </p>
          </div>
        </div>

        {/* 3 PILLARS GRID */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-7 transition duration-200 hover:-translate-y-1 hover:border-[#243C91]/40 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#243C91]/10 text-[#243C91] transition duration-200 group-hover:bg-[#243C91] group-hover:text-white">
                    {pillar.icon}
                  </div>

                  <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600">
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold text-gray-900">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {pillar.description}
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