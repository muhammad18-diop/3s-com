const materials = [
  {
    id: "papiers-finitions",
    category: "Impression",
    title: "Papiers couchés & pelliculage",
    description:
      "Des grammages adaptés à chaque usage, du document administratif jusqu'au support commercial premium.",
    specs: [
      "Cartes de visite 350g à 450g",
      "Pelliculage mat, brillant ou soft-touch",
      "Vernis sélectif et découpe à la forme",
    ],
    image:
      "https://www.ma-bonne-impression.fr/550-large_default/mon-kit-d-echantillons-papier-classique.jpg",
    alt: "Échantillons de papiers imprimés et pelliculages par 3S COM & SERVICES",
  },
  {
    id: "supports-grand-format",
    category: "Signalétique",
    title: "Bâches, vinyles & panneaux rigides",
    description:
      "Des matériaux résistants aux intempéries et aux rayons UV pour l'affichage intérieur, extérieur et événementiel.",
    specs: [
      "Bâche 510g avec œillets de fixation",
      "Vinyle adhésif polymère & micro-perforé",
      "Panneaux PVC, Akylux ou Dibond",
    ],
    image: "https://www.mandarine-sn.com/img/p/1/4/0/4/5/2/140452.jpg",
    alt: "Supports grand format, bâches et panneaux signalétiques 3S COM & SERVICES",
  },
  {
    id: "textiles-broderie",
    category: "Personnalisation",
    title: "Textiles, sérigraphie & broderie",
    description:
      "Des vêtements professionnels et promotionnels marqués pour résister aux lavages répétés et à l'usage quotidien.",
    specs: [
      "Broderie multi-fils haute définition",
      "Sérigraphie et transfert textile durable",
      "T-shirts, polos, chemises et tenues de travail",
    ],
    image:
      "https://atelierdaytona.ch/wp-content/uploads/2026/09/Melissart-1-819x1024.png",
    alt: "Broderie et marquage textile sur vêtements professionnels 3S COM & SERVICES",
  },
  {
    id: "objets-evenementiels",
    category: "Goodies & Événements",
    title: "Objets promotionnels & PLV",
    description:
      "Des articles utiles et visibles qui prolongent la présence de votre marque auprès de vos clients et partenaires.",
    specs: [
      "Mugs, stylos, carnets et porte-clés",
      "Roll-up, kakémonos et totems d'accueil",
      "Conditionnement soigné prêt pour livraison",
    ],
    image:
      "https://cms.cloudinary.vpsvc.com/images/if_ar_gt_1.1/c_scale,t_pdpHeroGallery_Gallery/if_else/c_scale,w_816/if_end/f_auto,q_auto:best,dpr_1.0/bynder-assets/0B5EE1D9-82C0-4882-AA66077AC6C50419/0B5EE1D9-82C0-4882-AA66077AC6C50419?cb=1791886840",
    alt: "Objets publicitaires et supports événementiels réalisés par 3S COM & SERVICES",
  },
];

export default function RealisationsMaterials() {
  return (
    <section className="border-t border-gray-200 bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* HEADER */}
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
            Détails techniques & matières
          </p>

          <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
            Des supports sélectionnés pour
            <span className="text-[#243C91]"> leur tenue et leur rendu.</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600">
            La réussite d'une réalisation tient autant au visuel qu'au choix du
            support. Nous vous conseillons les matières et finitions les plus
            adaptées à l'environnement de vos supports.
          </p>
        </div>

        {/* MATERIALS GRID */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {materials.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-gray-200 bg-gray-50 transition duration-200 hover:-translate-y-1 hover:border-[#243C91]/40 hover:bg-white hover:shadow-sm"
            >
              <div>
                {/* Image */}
                <div className="relative h-44 w-full overflow-hidden border-b border-gray-200 bg-white">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#243C91] shadow-xs">
                    {item.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-6 text-gray-600">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-gray-200/80 pt-4">
                    {item.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-start gap-2 text-xs font-medium text-gray-700"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#243C91]" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-5">
                <div className="h-1 w-10 rounded-full bg-gray-200 transition-all duration-200 group-hover:w-16 group-hover:bg-[#243C91]" />
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}