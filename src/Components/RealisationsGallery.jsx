import { useState } from "react";

const filters = [
  { key: "tous", label: "Toutes les réalisations" },
  { key: "offset", label: "Impression Offset" },
  { key: "numerique", label: "Numérique & Supports" },
  { key: "signaletique", label: "Signalétique & Véhicules" },
  { key: "textile", label: "Sérigraphie, Broderie & Confection" },
  { key: "evenementiel", label: "Audiovisuel & Événementiel" },
];

const projects = [
  {
    id: "offset-papeterie-brochures",
    title: "Flyers, brochures, cartes de visite & carnets",
    category: "offset",
    categoryLabel: "Impression Offset",
    client: "Entreprises, institutions & événements",
    summary:
      "Impression en série de flyers, dépliants, plaquettes, cartes de visite, calendriers, invitations, enveloppes, carnets de facture et packaging.",
    tags: ["Flyers & dépliants", "Cartes & carnets", "Brochures & packaging"],
    image:
      "https://plus.unsplash.com/premium_photo-1682145831233-066bfcafdfed?auto=format&fit=crop&w=900&q=80",
    alt: "Impression offset de flyers, brochures et supports de papeterie",
  },
  {
    id: "numerique-bache-vinyl-flex",
    title: "Bâches, vinyles, one way & supports flex",
    category: "numerique",
    categoryLabel: "Numérique & Supports",
    client: "Commerces, campagnes & affichage",
    summary:
      "Réalisation de supports sur vinyl, bâche, one way, papier dos bleu, transparent et flex avec finitions et prédécoupe adaptées.",
    tags: ["Vinyl & bâche", "One way & dos bleu", "Transparent & flex"],
    image:
      "https://images.unsplash.com/photo-1716471330463-f475b00f0506?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    alt: "Supports grand format, nuanciers et finitions d'impression numérique",
  },
  {
    id: "signaletique-enseignes-covering",
    title: "Enseignes, totems, kakémonos & branding véhicule",
    category: "signaletique",
    categoryLabel: "Signalétique & Véhicules",
    client: "Points de vente & flottes commerciales",
    summary:
      "Fabrication et pose d'enseignes, totems, kakémonos, drapeaux, chevalets, plaques de portes, oriflammes et branding véhicule (simple ou total covering).",
    tags: ["Enseignes & totems", "Kakémonos & drapeaux", "Branding véhicule"],
    image:
      "https://images.pexels.com/photos/33432833/pexels-photo-33432833/free-photo-of-vibrant-urban-scene-in-dakar-senegal.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Enseignes, affichage et environnement urbain de communication visuelle à Dakar",
  },
  {
    id: "textile-broderie-tenues-confection",
    title: "Polos, t-shirts, tenues de travail & confection",
    category: "textile",
    categoryLabel: "Sérigraphie, Broderie & Confection",
    client: "Équipes terrain, clubs & hôtellerie",
    summary:
      "Marquage et confection de t-shirts, polos, maillots, casquettes, gilets, tenues de travail, blouses, blousons, sacs, draps, nappes et serviettes.",
    tags: ["Sérigraphie & broderie", "Tenues de travail", "Confection & sacs"],
    image:
      "https://plus.unsplash.com/premium_photo-1683121531752-170305bde968?auto=format&fit=crop&w=900&q=80",
    alt: "Atelier de confection et personnalisation textile",
  },
  {
    id: "audiovisuel-spots-evenements",
    title: "Spots vidéo, tournages, lancements & salons",
    category: "evenementiel",
    categoryLabel: "Audiovisuel & Événementiel",
    client: "Marques, organisations & salons",
    summary:
      "Réalisation de spots vidéo, tournages/shootings, films, clips ainsi que l'accompagnement pour lancements de produits, animations, forums et salons.",
    tags: ["Spots & tournage", "Lancement produit", "Forums & salons"],
    image:
      "https://plus.unsplash.com/premium_photo-1681398556150-7fa0d1e72703?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    alt: "Équipe de projet préparant une campagne et un événement",
  },
  {
    id: "goodies-cachets-bureautique",
    title: "Mugs, cachets & équipements bureautiques",
    category: "offset",
    categoryLabel: "Impression & Bureautique",
    client: "Bureaux & cadeaux d'entreprise",
    summary:
      "Objets personnalisés, cachets, matériels et consommables informatiques, livraison express et mobilier d'accompagnement.",
    tags: ["Goodies & mugs", "Cachets", "Bureautique & express"],
    image:
      "https://plus.unsplash.com/premium_photo-1661772194962-aaa4f2b1ead5?auto=format&fit=crop&w=900&q=80",
    alt: "Objet personnalisé et espace de travail professionnel",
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
            Filtrez nos réalisations par domaine pour parcourir nos supports
            offset, numériques, signalétiques, textiles et événementiels.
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