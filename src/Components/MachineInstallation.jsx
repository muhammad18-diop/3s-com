import { Button } from "flowbite-react";

const installationSteps = [
  {
    number: "01",
    title: "Préparation & installation sur site",
    description:
      "Mise en place de l'équipement dans votre espace, vérification des branchements et contrôle des conditions de fonctionnement avant démarrage.",
    points: [
      "Positionnement stable et raccordements",
      "Vérification des alimentations et périphériques",
      "Contrôle des conditions d'atelier",
    ],
  },
  {
    number: "02",
    title: "Calibrage, tests & réglages",
    description:
      "Paramétrage des impressions, températures, pressions ou trajectoires de découpe avec des essais concrets sur vos supports.",
    points: [
      "Alignement et essais sur matière",
      "Réglage des paramètres (impression, chauffe, découpe)",
      "Validation du rendu avant exploitation",
    ],
  },
  {
    number: "03",
    title: "Prise en main & entretien courant",
    description:
      "Accompagnement des opérateurs sur les gestes essentiels de démarrage, de nettoyage et de maintenance préventive.",
    points: [
      "Démonstration pratique pas à pas",
      "Bonnes pratiques de nettoyage et d'entretien",
      "Conseils pour préserver la longévité du matériel",
    ],
  },
];

export default function MachinesInstallation() {
  return (
    <section
      id="installation-mise-en-route"
      className="border-t border-gray-200 bg-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* HEADER */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
              Installation & mise en route
            </p>

            <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              Une mise en service rigoureuse pour
              <span className="text-[#243C91]"> démarrer sans blocage.</span>
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600">
              <strong className="font-semibold text-gray-900">
                3S COM & SERVICES
              </strong>{" "}
              assure l'installation et la mise en route de vos équipements afin
              que votre atelier soit opérationnel dans les meilleures conditions.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 lg:col-span-5">
            <img
              src="https://plus.unsplash.com/premium_photo-1661778490723-371305b4fb06?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="Équipe technique et conseil autour de la mise en route d'un projet"
              className="h-52 w-full object-cover sm:h-60"
            />
          </div>
        </div>

        {/* 3 STEPS GRID */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {installationSteps.map((step) => (
            <article
              key={step.number}
              className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-gray-50 p-7 transition duration-200 hover:-translate-y-1 hover:border-[#243C91]/40 hover:bg-white hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#243C91]">
                    {step.number}
                  </span>
                  <span className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-semibold text-gray-600">
                    Mise en service
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-gray-900">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-sm leading-6 text-gray-600">
                  {step.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-gray-200/80 pt-4">
                  {step.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-xs font-medium text-gray-700 sm:text-sm"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#243C91]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 h-1 w-10 rounded-full bg-gray-200 transition-all duration-200 group-hover:w-16 group-hover:bg-[#243C91]" />
            </article>
          ))}
        </div>

        {/* CTA BOTTOM */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-gray-50 px-6 py-5">
          <p className="text-sm font-medium text-gray-700">
            Besoin d'une installation ou d'une vérification de votre équipement ?
          </p>

          <Button
            href="/contact?sujet=installation-machine"
            className="!bg-[#243C91] p-3 font-medium text-white hover:!bg-[#1B2D70]"
          >
            Planifier une intervention
          </Button>
        </div>

      </div>
    </section>
  );
}