import { useState } from "react";

const filters = [
  { key: "tous", label: "Toutes les réalisations" },
  { key: "impression", label: "Impression" },
  { key: "signaletique", label: "Signalétique & Branding" },
  { key: "serigraphie", label: "Sérigraphie & Broderie" },
  { key: "evenementiel", label: "Événementiel" },
  { key: "confection", label: "Confection & Goodies" },
];

const projects = [
  {
    id: "cartes-brochures-commerciales",
    title: "Pack papeterie & brochures commerciales",
    category: "impression",
    categoryLabel: "Impression offset & numérique",
    client: "Cabinet de conseil & services",
    summary:
      "Impression de cartes de visite 350g pelliculées mat, dépliants 3 volets et chemises à rabats aux couleurs de l'entreprise.",
    tags: ["Offset / Numérique", "Pelliculage mat", "Livraison sur site"],
    image:
      "https://cdn.prod.website-files.com/659b35bc94cb89bfbb4aac25/65aa43ed18ef6506a470d7e5_655e003ce0a3d8cbe70ef6c0_Cartes%2520de%2520visite%2520-%2520Limoges%2520(1)%2520(1).png",
    alt: "Brochures imprimées et cartes de visite réalisées par 3S COM & SERVICES",
  },
  {
    id: "enseigne-vitrophanie-vitrine",
    title: "Enseigne rigide & habillage de vitrine",
    category: "signaletique",
    categoryLabel: "Signalétique & branding",
    client: "Point de vente & showroom",
    summary:
      "Conception et pose d'une signalétique visible de loin avec panneau extérieur résistant et vitrophanie sur mesure.",
    tags: ["Enseigne extérieure", "Vitrophanie", "Pose & finition"],
    image:
      "https://upload.wikimedia.org/wikipedia/commons/5/5f/Old_Bakery_-_29_rue_des_Francs-Bourgeois%2C_Paris.jpg?utm_source=fr.wikipedia.org&utm_campaign=index&utm_content=original",
    alt: "Enseigne commerciale et vitrophanie posées par 3S COM & SERVICES",
  },
  {
    id: "polos-brodes-tenues-equipe",
    title: "Polos brodés & tenues d'équipe",
    category: "serigraphie",
    categoryLabel: "Sérigraphie & broderie",
    client: "Équipe technique & commerciale",
    summary:
      "Broderie haute tenue du logo sur polos et tenues professionnelles pour renforcer la visibilité des équipes sur le terrain.",
    tags: ["Broderie", "Sérigraphie", "Tenues pros"],
    image: "https://textile-print.fr/wp-content/uploads/2026/06/polo-personnalise.png",
    alt: "Polos et textiles professionnels brodés par 3S COM & SERVICES",
  },
  {
    id: "stand-rollup-evenement",
    title: "Roll-up, kakémonos & supports de salon",
    category: "evenementiel",
    categoryLabel: "Communication événementielle",
    client: "Conférence & lancement produit",
    summary:
      "Réalisation rapide de roll-up autoportants, bâches d'accueil et badges nominatifs prêts pour l'installation événementielle.",
    tags: ["Roll-up", "Bâche", "Badges événement"],
    image:
      "https://e4t5x9m6.rocketcdn.me/wp-content/uploads/2018/05/roll-up-salon-510x510.png",
    alt: "Roll-up et supports événementiels installés par 3S COM & SERVICES",
  },
  {
    id: "goodies-mugs-sacs-personnalises",
    title: "Mugs, sacs & articles personnalisés",
    category: "confection",
    categoryLabel: "Confection & personnalisation",
    client: "Campagne client & fidélisation",
    summary:
      "Personnalisation de mugs, tote bags, stylos et carnets aux couleurs de la marque pour accompagner les temps forts clients.",
    tags: ["Goodies", "Personnalisation", "Série sur mesure"],
    image:
      "https://cms.cloudinary.vpsvc.com/images/if_ar_gt_1.1/c_scale,t_pdpHeroGallery_Gallery/if_else/c_scale,w_816/if_end/f_auto,q_auto:best,dpr_1.0/bynder-assets/0B5EE1D9-82C0-4882-AA66077AC6C50419/0B5EE1D9-82C0-4882-AA66077AC6C50419?cb=1791886840",
    alt: "Objets publicitaires, mugs et sacs personnalisés par 3S COM & SERVICES",
  },
  {
    id: "signaletique-directionnelle-bureaux",
    title: "Signalétique intérieure & supports d'accueil",
    category: "signaletique",
    categoryLabel: "Signalétique & branding",
    client: "Bureaux & espace d'accueil",
    summary:
      "Panneaux indicateurs, affichage d'accueil et supports d'information cohérents pour orienter visiteurs et collaborateurs.",
    tags: ["Signalétique interne", "Supports rigides", "Charte unifiée"],
    image: "https://www.mandarine-sn.com/img/p/1/4/0/4/5/2/140452.jpg",
    alt: "Signalétique intérieure et affichage d'accueil par 3S COM & SERVICES",
  },
];

export default function RealisationsGallery() {
  const [activeFilter, setActiveFilter] = useState("tous");

  const filteredProjects =
    activeFilter === "tous"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section
      id="galerie-projets"
      className="border-t border-gray-200 bg-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* HEADER */}
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
            Galerie des projets
          </p>

          <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
            Une sélection de réalisations par
            <span className="text-[#243C91]"> pôle d'expertise.</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600">
            Filtrez nos réalisations selon vos besoins pour visualiser des
            exemples concrets d'impression, de signalétique, de marquage textile
            et d'objets personnalisés.
          </p>
        </div>

        {/* FILTER TABS */}
        <div
          role="tablist"
          aria-label="Filtrer les réalisations par catégorie"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.key)}
                className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#243C91] text-white shadow-xs"
                    : "border border-gray-200 bg-gray-50 text-gray-700 hover:border-[#243C91]/40 hover:bg-white hover:text-[#243C91]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* PROJECTS GRID */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 transition duration-200 hover:-translate-y-1 hover:border-[#243C91]/40 hover:bg-white hover:shadow-sm"
            >
              <div>
                {/* Image */}
                <div className="relative h-52 w-full overflow-hidden border-b border-gray-200 bg-white">
                  <img
                    src={project.image}
                    alt={project.alt}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-md bg-white/95 px-3 py-1 text-xs font-semibold text-[#243C91] shadow-xs">
                    {project.categoryLabel}
                  </span>
                </div>

                {/* Body */}
                <div className="p-6">
                  <p className="text-xs font-medium text-gray-500">
                    {project.client}
                  </p>

                  <h3 className="mt-1.5 text-lg font-bold text-gray-900">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-6 text-gray-600">
                    {project.summary}
                  </p>

                  {/* Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer link */}
              <div className="border-t border-gray-200/80 px-6 py-4">
                <a
                  href={`/contact?service=${project.category}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#243C91] transition hover:text-[#1B2D70]"
                >
                  <span>Demander un devis similaire</span>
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