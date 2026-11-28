const expertises = [
  {
    id: "impression",
    title: "Impression offset et numérique",
    description:
      "Des impressions haute définition sur tous types de supports papier et carton, en petite comme en grande série.",
    items: [
      "Cartes de visite, flyers, dépliants et plaquettes",
      "Affiches grand format, brochures et catalogues",
      "En-têtes de lettre, chemises à rabats et carnets",
    ],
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
          d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
        />
      </svg>
    ),
  },
  {
    id: "audiovisuel",
    title: "Communication audiovisuelle",
    description:
      "Valorisez votre marque avec des contenus visuels et dynamiques pensés pour captiver votre audience.",
    items: [
      "Conception graphique et identité visuelle",
      "Spots promotionnels, vidéos d'entreprise et motion design",
      "Création de supports digitaux pour réseaux sociaux",
    ],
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
          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    id: "signaletique",
    title: "Signalétique et branding",
    description:
      "Renforcez votre visibilité intérieure et extérieure grâce à des supports durables et impactants.",
    items: [
      "Enseignes, panneaux publicitaires et totems",
      "Bâches, kakémonos, roll-up et vitrophanie",
      "Habillage de vitrines, façades et véhicules",
    ],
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
          d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
        />
      </svg>
    ),
  },
  {
    id: "serigraphie",
    title: "Sérigraphie et broderie",
    description:
      "Un marquage précis et résistant pour habiller vos équipes et personnaliser vos textiles professionnels.",
    items: [
      "T-shirts, polos, chemises et casquettes personnalisés",
      "Tenues de travail, gilets et uniformes d'entreprise",
      "Broderie haute tenue et flocage textile",
    ],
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
          d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
        />
      </svg>
    ),
  },
  {
    id: "confection",
    title: "Confection et personnalisation",
    description:
      "Des objets publicitaires et articles sur mesure aux couleurs de votre entreprise pour fidéliser vos clients.",
    items: [
      "Mugs, stylos, porte-clés, agendas et blocs-notes",
      "Sacs shopping, tote bags et coffrets cadeaux",
      "Badges, tampons et articles promotionnels",
    ],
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
          d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
        />
      </svg>
    ),
  },
  {
    id: "evenementiel",
    title: "Communication événementielle",
    description:
      "Tout le nécessaire pour réussir vos salons, conférences, lancements de produits et cérémonies.",
    items: [
      "Stands modulaires, comptoirs d'accueil et arches",
      "Banderoles, drapeaux publicitaires (oriflammes)",
      "Badges visiteurs, invitations et programmes",
    ],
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
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    id: "bureautique",
    title: "Bureautique",
    description:
      "Approvisionnement et solutions pratiques pour équiper vos espaces de travail au quotidien.",
    items: [
      "Fournitures de bureau et consommables d'impression",
      "Papeterie professionnelle et classement",
      "Livraison rapide sur site pour les entreprises",
    ],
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
          d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
];

export default function ServicesCatalog() {
  return (
    <section
      id="expertises"
      className="border-t border-gray-200 bg-gray-50 py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* HEADER */}
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
            Catalogue des expertises
          </p>

          <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
            Sept pôles de compétences pour
            <span className="text-[#243C91]"> concrétiser vos projets.</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600">
            Découvrez l'ensemble de nos savoir-faire. Chaque prestation est
            réalisée sur mesure avec un accompagnement personnalisé et une
            livraison rapide.
          </p>
        </div>

        {/* EXPERTISES GRID */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {expertises.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="group flex scroll-mt-24 flex-col justify-between rounded-xl border border-gray-200 bg-white p-7 transition duration-200 hover:-translate-y-1 hover:border-[#243C91]/40 hover:shadow-sm"
            >
              <div>
                {/* Icon */}
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#243C91]/10 text-[#243C91] transition duration-200 group-hover:bg-[#243C91] group-hover:text-white">
                  {service.icon}
                </div>

                {/* Title & description */}
                <h3 className="mt-6 text-xl font-bold text-gray-900">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {service.description}
                </p>

                {/* Bullet list */}
                <ul className="mt-5 space-y-2.5 border-t border-gray-100 pt-5">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-gray-700"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#243C91]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action link */}
              <div className="mt-7 border-t border-gray-100 pt-4">
                <a
                  href={`/contact?service=${service.id}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#243C91] transition hover:text-[#1B2D70]"
                >
                  <span>Demander un devis</span>
                  <svg
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}