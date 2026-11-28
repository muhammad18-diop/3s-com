import { Button } from "flowbite-react";

const transformations = [
  {
    id: "facade-enseigne",
    category: "Signalétique & Branding",
    title: "Habillage complet d'une devanture commerciale",
    clientType: "Boutique & Espace de vente",
    before: {
      label: "Étape 01 — Conception & BAT",
      image:
        "https://img.magnific.com/photos-gratuite/nature-morte-journee-du-design-graphique_52683-160824.jpg?semt=ais_hybrid&w=740&q=80",
      caption:
        "Prise de cotes sur site, création de la maquette 2D et validation du rendu avant fabrication.",
    },
    after: {
      label: "Étape 02 — Pose & Rendu final",
      image:
        "https://www.mandarine-sn.com/138329-home_default/enseigne-facade-carre.jpg",
      caption:
        "Enseigne rigide haute résistance, vitrophanie micro-perforée et pose réalisée par notre équipe.",
    },
    specs: ["Panneau Dibond 3 mm", "Vinyle polymère anti-UV", "Pose sur site incluse"],
  },
  {
    id: "identite-textile",
    category: "Sérigraphie, Broderie & Papeterie",
    title: "Déploiement d'identité visuelle pour une équipe terrain",
    clientType: "PME & Prestataire de services",
    before: {
      label: "Étape 01 — Préparation graphique",
      image:
        "https://www.corep.fr/galeries/Guides/Carterie%20et%20faire-part/Carte%20de%20visite/Guide-des-cartes-de-visite.jpg",
      caption:
        "Adaptation vectorielle du logo, choix des grammages papier et sélection des textiles respirants.",
    },
    after: {
      label: "Étape 02 — Production & Livraison",
      image:
        "https://textileaddict.me/wp-content/uploads/2025/04/Serigraphie-ou-broderie-textileaddict-768x403.webp",
      caption:
        "Polos brodés haute densité, cartes de visite pelliculées mat et badges livrés prêts à l'emploi.",
    },
    specs: ["Broderie 8 couleurs", "Cartes 350g pelliculage mat", "Livraison express 72h"],
  },
];

export default function RealisationsTransformation() {
  return (
    <section className="border-t border-gray-200 bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* HEADER */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
              Du fichier au produit fini
            </p>

            <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              La précision de nos réalisations,
              <span className="text-[#243C91]"> de la maquette à la pose.</span>
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600">
              Découvrez comment <strong className="font-semibold text-gray-900">3S COM & SERVICES</strong> transforme
              vos fichiers graphiques et vos idées en supports concrets, durables
              et fidèles à votre image de marque.
            </p>
          </div>

          <div className="shrink-0">
            <Button
              href="/contact"
              className="!bg-[#243C91] p-3 font-medium text-white hover:!bg-[#1B2D70]"
            >
              Confier votre projet
            </Button>
          </div>
        </div>

        {/* TRANSFORMATIONS LIST */}
        <div className="mt-12 space-y-10">
          {transformations.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8"
            >
              {/* Project Meta */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-5">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#243C91]">
                    {project.category}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-gray-900 sm:text-2xl">
                    {project.title}
                  </h3>
                </div>

                <span className="rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-medium text-gray-700">
                  {project.clientType}
                </span>
              </div>

              {/* Before / After Grid */}
              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                {/* Avant / Conception */}
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                  <div className="relative">
                    <img
                      src={project.before.image}
                      alt={project.before.label}
                      className="h-60 w-full object-cover sm:h-72"
                    />
                    <span className="absolute left-4 top-4 rounded-md bg-gray-900/85 px-3 py-1 text-xs font-semibold text-white">
                      {project.before.label}
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="text-sm leading-6 text-gray-600">
                      {project.before.caption}
                    </p>
                  </div>
                </div>

                {/* Après / Rendu final */}
                <div className="overflow-hidden rounded-xl border-2 border-[#243C91]/30 bg-white">
                  <div className="relative">
                    <img
                      src={project.after.image}
                      alt={project.after.label}
                      className="h-60 w-full object-cover sm:h-72"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-md bg-[#243C91] px-3 py-1 text-xs font-semibold text-white">
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>{project.after.label}</span>
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="text-sm leading-6 text-gray-700">
                      {project.after.caption}
                    </p>
                  </div>
                </div>
              </div>

              {/* Technical Specs Footer */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 pt-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Finitions :
                  </span>
                  {project.specs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-md border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-700"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <a
                  href={`/contact?projet=${project.id}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#243C91] transition hover:text-[#1B2D70]"
                >
                  <span>Demander une réalisation similaire</span>
                  <svg
                    className="h-4 w-4"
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