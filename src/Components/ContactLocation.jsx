import { Button } from "flowbite-react";

const deliveryZones = [
  {
    id: "sebikotane-diamniadio",
    zone: "Sébikotane, Diamniadio & environs",
    delay: "Proximité immédiate",
    details:
      "Remise directe à l'atelier, prise de cotes sur site et livraisons rapides pour entreprises, commerces et établissements locaux.",
  },
  {
    id: "dakar-banlieue",
    zone: "Dakar, Rufisque, Pikine & Guédiawaye",
    delay: "Livraison planifiée",
    details:
      "Acheminement de vos supports imprimés, enseignes, tenues personnalisées et équipements événementiels jusqu'à vos bureaux ou lieux d'événement.",
  },
  {
    id: "autres-regions",
    zone: "Autres régions du Sénégal",
    delay: "Expédition organisée",
    details:
      "Conditionnement protecteur et coordination d'expédition pour vos commandes de papeterie, textiles ou supports de communication.",
  },
];

const steps = [
  {
    number: "01",
    title: "Échange & cadrage",
    text: "Validation des quantités, formats, matières, finitions et éventuelle pose ou livraison.",
  },
  {
    number: "02",
    title: "Préparation & validation",
    text: "Contrôle des fichiers ou conception graphique avec vérification avant lancement en production.",
  },
  {
    number: "03",
    title: "Production & livraison",
    text: "Fabrication soignée dans nos pôles d'expertise, puis retrait ou livraison à l'adresse convenue.",
  },
];

export default function ContactLocation() {
  return (
    <section className="border-t border-gray-200 bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* HEADER */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
              Localisation & zones de livraison
            </p>

            <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              Ancrés à Sébikotane et actifs dans
              <span className="text-[#243C91]"> toute la région de Dakar.</span>
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600">
              <strong className="font-semibold text-gray-900">
                3S COM & SERVICES
              </strong>{" "}
              accompagne ses clients en proximité à Sébikotane, à travers
              l'agglomération dakaroise et vers d'autres localités selon la
              nature de la commande.
            </p>
          </div>

          <div className="shrink-0">
            <Button
              href="#formulaire-contact"
              className="!bg-[#243C91] p-3 font-medium text-white hover:!bg-[#1B2D70]"
            >
              Planifier une commande
            </Button>
          </div>
        </div>

        {/* ZONES GRID */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {deliveryZones.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-gray-50 p-7 transition duration-200 hover:-translate-y-1 hover:border-[#243C91]/40 hover:bg-white hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#243C91]/10 text-[#243C91] transition duration-200 group-hover:bg-[#243C91] group-hover:text-white">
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
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>

                  <span className="rounded-md border border-gray-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#243C91]">
                    {item.delay}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-gray-900">
                  {item.zone}
                </h3>

                <p className="mt-2.5 text-sm leading-6 text-gray-600">
                  {item.details}
                </p>
              </div>

              <div className="mt-6 h-1 w-10 rounded-full bg-gray-200 transition-all duration-200 group-hover:w-16 group-hover:bg-[#243C91]" />
            </article>
          ))}
        </div>

        {/* PROCESS STRIP */}
        <div className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#243C91]">
            Comment se déroule votre prise de contact
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-gray-200 bg-white p-5"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#243C91]">
                  Étape {step.number}
                </span>
                <h3 className="mt-1.5 text-base font-bold text-gray-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}