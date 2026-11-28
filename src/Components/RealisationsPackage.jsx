import { Button } from "flowbite-react";

const packages = [
  {
    id: "lancement-entreprise",
    badge: "Création & Visibilité",
    title: "Pack Lancement d'Entreprise",
    description:
      "L'essentiel pour poser une identité professionnelle cohérente dès l'ouverture de vos bureaux ou de votre point de vente.",
    deliverables: [
      "Cartes de visite & papier à en-tête",
      "Plaquettes commerciales & flyers",
      "Enseigne de façade ou plaque professionnelle",
      "Tampons encreurs & chemises à rabats",
    ],
    delay: "Délai moyen : 3 à 5 jours",
    featured: false,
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
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
  },
  {
    id: "evenement-salon",
    badge: "Le plus demandé",
    title: "Pack Événement & Salon",
    description:
      "Un dispositif complet et mobile pour maximiser votre impact lors de vos foires, conférences, inaugurations et séminaires.",
    deliverables: [
      "Roll-up, kakémonos & bâches grand format",
      "Comptoir d'accueil & habillage de stand",
      "Badges nominatifs, programmes & invitations",
      "T-shirts d'équipe & sacs goodies personnalisés",
    ],
    delay: "Délai moyen : 48h à 72h",
    featured: true,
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
    id: "identite-textile-flotte",
    badge: "Image & Terrain",
    title: "Pack Identité Textile & Flotte",
    description:
      "Harmonisez la tenue de vos collaborateurs et la visibilité de vos déplacements professionnels au quotidien.",
    deliverables: [
      "Polos, chemises & casquettes brodés",
      "Tenues de travail & gilets haute visibilité",
      "Marquage adhésif sur véhicules utilitaires",
      "Mugs, stylos & carnets aux couleurs de la marque",
    ],
    delay: "Délai moyen : 4 à 6 jours",
    featured: false,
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
];

export default function RealisationsPackages() {
  return (
    <section className="border-t border-gray-200 bg-gray-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* HEADER */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
            Projets clés en main
          </p>

          <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
            Des combinaisons de supports pensées pour
            <span className="text-[#243C91]"> chaque besoin métier.</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600">
            Inspirez-vous de nos configurations les plus réalisées. Chaque pack
            est entièrement modulable selon vos quantités, vos finitions et vos
            délais de livraison.
          </p>
        </div>

        {/* PACKAGES GRID */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {packages.map((pack) => (
            <article
              key={pack.id}
              className={`group flex flex-col justify-between rounded-2xl bg-white p-7 transition duration-200 hover:-translate-y-1 hover:shadow-sm ${
                pack.featured
                  ? "border-2 border-[#243C91] ring-1 ring-[#243C91]/10"
                  : "border border-gray-200 hover:border-[#243C91]/40"
              }`}
            >
              <div>
                {/* Top row: Icon + Badge */}
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-lg transition duration-200 ${
                      pack.featured
                        ? "bg-[#243C91] text-white"
                        : "bg-[#243C91]/10 text-[#243C91] group-hover:bg-[#243C91] group-hover:text-white"
                    }`}
                  >
                    {pack.icon}
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      pack.featured
                        ? "bg-[#243C91] text-white"
                        : "border border-gray-200 bg-gray-50 text-gray-600"
                    }`}
                  >
                    {pack.badge}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="mt-6 text-xl font-bold text-gray-900">
                  {pack.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {pack.description}
                </p>

                {/* Deliverables list */}
                <ul className="mt-6 space-y-3 border-t border-gray-100 pt-5">
                  {pack.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-gray-700"
                    >
                      <svg
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#243C91]"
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
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom: Delay + CTA */}
              <div className="mt-8 border-t border-gray-100 pt-5">
                <p className="mb-4 flex items-center gap-2 text-xs font-medium text-gray-500">
                  <svg
                    className="h-4 w-4 text-[#243C91]"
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
                  <span>{pack.delay}</span>
                </p>

                <Button
                  href={`/contact?pack=${pack.id}`}
                  className={`w-full p-2.5 font-medium transition ${
                    pack.featured
                      ? "!bg-[#243C91] text-white hover:!bg-[#1B2D70]"
                      : "!border !border-gray-300 !bg-white !text-gray-900 hover:!border-[#243C91] hover:!text-[#243C91]"
                  }`}
                >
                  Demander un projet similaire
                </Button>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}