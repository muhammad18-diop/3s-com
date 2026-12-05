import { Button } from "flowbite-react";

const formationModules = [
  {
    code: "MODULE 01",
    title: "Bases de l'infographie & composition visuelle",
    description:
      "Apprenez à structurer vos visuels, choisir vos typographies, gérer les hiérarchies et concevoir des supports lisibles et cohérents.",
    points: [
      "Formats, marges et zones de sécurité",
      "Harmonie des couleurs et hiérarchie visuelle",
      "Création de visuels pour réseaux, print et affichage",
    ],
  },
  {
    code: "MODULE 02",
    title: "Préparation de fichiers & vectorisation",
    description:
      "Maîtrisez la préparation technique de vos créations pour éviter les erreurs de rendu lors de l'impression ou de la production.",
    points: [
      "Vectorisation de logos et gestion des contours",
      "Résolution, transparence et exports adaptés",
      "Vérification du Bon à Tirer (BAT) avant lancement",
    ],
  },
  {
    code: "MODULE 03",
    title: "Adaptation aux supports & machines d'atelier",
    description:
      "Appliquez vos fichiers à des cas concrets selon les supports et équipements : textile, signalétique, objets ou découpe.",
    points: [
      "Préparation pour marquage textile, presse ou broderie",
      "Mise au format pour enseigne, bâche, vinyl ou découpe",
      "Exercices pratiques orientés production réelle",
    ],
  },
];

export default function MachinesFormationInfographie() {
  return (
    <section
      id="formation-infographie"
      className="border-t border-gray-200 bg-gray-50 py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* HEADER */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
              Formation en infographie
            </p>

            <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              Maîtrisez la conception de vos visuels,
              <span className="text-[#243C91]"> du fichier jusqu'au support.</span>
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600">
              <strong className="font-semibold text-gray-900">
                3S COM & SERVICES
              </strong>{" "}
              propose une formation orientée pratique pour permettre aux
              débutants, opérateurs et porteurs de projet de concevoir et
              préparer des fichiers exploitables en impression et en atelier.
            </p>
          </div>

          <div className="shrink-0">
            <Button
              href="/contact?sujet=formation-infographie"
              className="!bg-[#243C91] p-3 font-medium text-white hover:!bg-[#1B2D70]"
            >
              Demander le programme
            </Button>
          </div>
        </div>

        {/* MODULES GRID */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {formationModules.map((mod) => (
            <article
              key={mod.code}
              className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-7 transition duration-200 hover:-translate-y-1 hover:border-[#243C91]/40 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#243C91]">
                    {mod.code}
                  </span>
                  <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600">
                    Pratique
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-gray-900">
                  {mod.title}
                </h3>

                <p className="mt-2.5 text-sm leading-6 text-gray-600">
                  {mod.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-gray-200/80 pt-4">
                  {mod.points.map((pt) => (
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

        {/* FOOTER BANNER */}
        <div className="mt-10 grid items-center gap-6 overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-xl lg:col-span-4">
            <img
              src="https://images.unsplash.com/photo-1787647562528-c591a0011510?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="Session de travail sur nuanciers couleurs et supports imprimés"
              className="h-44 w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-8 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#243C91]">
                Accompagnement sur mesure
              </p>
              <h3 className="mt-1 text-lg font-bold text-gray-900 sm:text-xl">
                Vous souhaitez former votre équipe ou démarrer en infographie ?
              </h3>
              <p className="mt-1.5 text-sm text-gray-600">
                Contactez-nous pour définir les besoins, le niveau de départ et
                les modalités d'accompagnement.
              </p>
            </div>

            <Button
              href="/contact?sujet=inscription-formation"
              className="shrink-0 !bg-[#243C91] p-3 font-medium text-white hover:!bg-[#1B2D70]"
            >
              Nous contacter
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
}