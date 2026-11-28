const sectors = [
  "Entreprises & PME",
  "Commerces & Boutiques",
  "Événementiel & Salons",
  "Institutions & Organisations",
  "Écoles & Formations",
  "Restauration & Hôtellerie",
];

const testimonials = [
  {
    id: "client-1",
    quote:
      "Nous avons confié à 3S COM & SERVICES nos cartes de visite, kakémonos et polos brodés pour notre lancement. Le rendu est impeccable et la livraison a été assurée dans les délais prévus.",
    author: "Moussa Ndiaye",
    role: "Responsable Commercial — Entreprise de services",
    project: "Papeterie, Roll-up & Broderie",
  },
  {
    id: "client-2",
    quote:
      "Un seul interlocuteur pour notre signalétique extérieure, nos flyers et les tenues de notre équipe événementielle. Leur accompagnement sur la préparation des fichiers nous a fait gagner beaucoup de temps.",
    author: "Aïssatou Diallo",
    role: "Coordinatrice Événementielle — Agence & Organisation",
    project: "Signalétique & Supports événementiels",
  },
  {
    id: "client-3",
    quote:
      "La qualité d'impression et la tenue du marquage sur nos articles personnalisés ont vraiment séduit nos clients. Un partenaire fiable, réactif et attentif aux finitions.",
    author: "Ibrahima Fall",
    role: "Gérant — Point de vente & Commerce",
    project: "Goodies, Sérigraphie & Livraison",
  },
];

export default function RealisationsTestimonials() {
  return (
    <section className="border-t border-gray-200 bg-gray-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* HEADER */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
              Secteurs accompagnés & retours clients
            </p>

            <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              Une confiance bâtie sur
              <span className="text-[#243C91]"> la qualité et la ponctualité.</span>
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600">
              3S COM & SERVICES accompagne des structures variées dans la
              conception, l'impression, la personnalisation et la livraison de
              leurs supports de communication au quotidien.
            </p>
          </div>
        </div>

        {/* SECTORS STRIP */}
        <div className="mt-10 rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-gray-500">
            Principaux secteurs d'activité accompagnés
          </p>

          <div className="flex flex-wrap gap-2.5">
            {sectors.map((sector) => (
              <span
                key={sector}
                className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-2 text-xs font-semibold text-gray-700 sm:text-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#243C91]" />
                <span>{sector}</span>
              </span>
            ))}
          </div>
        </div>

        {/* TESTIMONIALS GRID */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-7 transition duration-200 hover:-translate-y-1 hover:border-[#243C91]/40 hover:shadow-sm"
            >
              <div>
                {/* Quote icon */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#243C91]/10 text-[#243C91] transition duration-200 group-hover:bg-[#243C91] group-hover:text-white">
                    <svg
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M7.17 6A5.001 5.001 0 002 11v7a2 2 0 002 2h4a2 2 0 002-2v-5a2 2 0 00-2-2H6.5a3 3 0 012.67-3.66L8.5 6H7.17zm10 0A5.001 5.001 0 0012 11v7a2 2 0 002 2h4a2 2 0 002-2v-5a2 2 0 00-2-2h-1.5a3 3 0 012.67-3.66L18.5 6h-1.33z" />
                    </svg>
                  </div>

                  <span className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-600">
                    {item.project}
                  </span>
                </div>

                {/* Quote text */}
                <blockquote className="mt-5 text-sm leading-7 text-gray-700">
                  « {item.quote} »
                </blockquote>
              </div>

              {/* Author info */}
              <div className="mt-6 border-t border-gray-100 pt-4">
                <p className="text-sm font-bold text-gray-900">{item.author}</p>
                <p className="mt-0.5 text-xs text-gray-500">{item.role}</p>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}