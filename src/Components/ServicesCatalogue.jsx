import { useState } from "react";
import { Button } from "flowbite-react";

const serviceCategories = [
  {
    id: "all",
    label: "Tous les pôles",
  },
  {
    id: "impression-offset",
    label: "Impression Offset",
  },
  {
    id: "impression-numerique",
    label: "Numérique & Grand Format",
  },
  {
    id: "signaletique-vehicule",
    label: "Signalétique & Véhicules",
  },
  {
    id: "textile-confection",
    label: "Textile & Confection",
  },
  {
    id: "audiovisuel-evenementiel",
    label: "Audiovisuel & Événementiel",
  },
  {
    id: "bureautique-equipement",
    label: "Bureautique & Atelier",
  },
];

const catalogItems = [
  {
    id: "offset-supports",
    category: "impression-offset",
    categoryLabel: "Impression Offset",
    title: "Papeterie, édition & packaging",
    description:
      "Production de supports imprimés sur mesure pour la communication institutionnelle, commerciale et événementielle.",
    supports: [
      "Flyers, dépliants & plaquettes",
      "Cartes de visite & cartes d'invitation",
      "Brochures, calendriers & enveloppes",
      "Carnets de facture & packaging",
    ],
    techniques: "Offset & finitions sur mesure",
  },
  {
    id: "numerique-supports",
    category: "impression-numerique",
    categoryLabel: "Numérique & Grand Format",
    title: "Supports grand format & marquage direct",
    description:
      "Impression haute définition sur rouleaux et supports dédiés pour l'affichage, la décoration et le transfert.",
    supports: [
      "Vinyl, bâche & one way",
      "Papier dos bleu, transparent & flex",
      "DTF & UV DTF",
      "Prédécoupe de précision",
    ],
    techniques: "Impression numérique, DTF, UV DTF & prédécoupe",
  },
  {
    id: "signaletique-branding",
    category: "signaletique-vehicule",
    categoryLabel: "Signalétique & Véhicules",
    title: "Signalétique extérieure, intérieure & véhicules",
    description:
      "Visibilité durable de vos locaux, points de vente et flottes professionnelles sur l'ensemble du territoire.",
    supports: [
      "Enseignes, totems & kakémonos",
      "Drapeaux, oriflammes & chevalets",
      "Plaques de portes & écharpes",
      "Branding véhicule (simple ou total covering)",
    ],
    techniques: "CNC, marquage laser & pose sur site",
  },
  {
    id: "textile-confection",
    category: "textile-confection",
    categoryLabel: "Textile & Confection",
    title: "Marquage textile, tenues pros & confection",
    description:
      "Personnalisation de vêtements, accessoires et linge de maison ou d'accueil selon vos besoins.",
    supports: [
      "T-shirts, polos, maillots & casquettes",
      "Gilets, tenues de travail, blouses & blousons",
      "Tenues de sport/travail & écharpes",
      "Draps de lit, nappes, serviettes & sacs (papier/plastique)",
    ],
    techniques: "Sérigraphie, flocage, broderie & presses (t-shirt, tasse, casquette)",
  },
  {
    id: "audiovisuel-evenementiel",
    category: "audiovisuel-evenementiel",
    categoryLabel: "Audiovisuel & Événementiel",
    title: "Production vidéo & animations terrain",
    description:
      "Accompagnement de vos temps forts de marque, campagnes de lancement et rencontres professionnelles.",
    supports: [
      "Spots vidéo, films & clips",
      "Tournage / shooting",
      "Lancement de produits & animation commerciale",
      "Forums & salons",
    ],
    techniques: "Captation audiovisuelle & déploiement événementiel",
  },
  {
    id: "bureautique-equipement",
    category: "bureautique-equipement",
    categoryLabel: "Bureautique & Atelier",
    title: "Fournitures de bureau & équipements",
    description:
      "Solutions pratiques pour l'organisation quotidienne des bureaux, espaces d'accueil et points de service.",
    supports: [
      "Cachets & marquage laser",
      "Matériels & consommables informatiques",
      "Service express & mobilier",
    ],
    techniques: "Préparation & remise organisée",
  },
];

export default function ServicesCatalog() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const visibleItems =
    selectedCategory === "all"
      ? catalogItems
      : catalogItems.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="expertises"
      className="border-t border-gray-200 bg-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* HEADER */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
              Catalogue des prestations
            </p>

            <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              Nos domaines d'intervention chez
              <span className="text-[#243C91]"> 3S COM & SERVICES.</span>
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600">
              Retrouvez l'ensemble de nos supports imprimés, solutions de
              signalétique, marquages textiles, productions audiovisuelles et
              prestations événementielles.
            </p>
          </div>

          <div className="shrink-0">
            <Button
              href="/contact"
              className="!bg-[#243C91] p-3 font-medium text-white hover:!bg-[#1B2D70]"
            >
              Demander un devis détaillé
            </Button>
          </div>
        </div>

        {/* CATEGORY FILTER */}
        <div
          role="tablist"
          aria-label="Filtrer les services par domaine"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {serviceCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "bg-[#243C91] text-white shadow-xs"
                    : "border border-gray-200 bg-gray-50 text-gray-700 hover:border-[#243C91]/40 hover:bg-white hover:text-[#243C91]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* SERVICES GRID */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-gray-50 p-7 transition duration-200 hover:-translate-y-1 hover:border-[#243C91]/40 hover:bg-white hover:shadow-sm"
            >
              <div>
                <span className="inline-block rounded-md border border-gray-200 bg-white px-3 py-1 text-xs font-semibold text-[#243C91]">
                  {item.categoryLabel}
                </span>

                <h3 className="mt-4 text-xl font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-gray-200/80 pt-4">
                  {item.supports.map((support) => (
                    <li
                      key={support}
                      className="flex items-start gap-2.5 text-sm font-medium text-gray-700"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#243C91]" />
                      <span>{support}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-gray-200/80 pt-4">
                <p className="text-xs font-medium text-gray-500">
                  Procédés :{" "}
                  <span className="font-semibold text-gray-700">
                    {item.techniques}
                  </span>
                </p>

                <a
                  href={`/contact?domaine=${item.category}`}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#243C91] transition hover:text-[#1B2D70]"
                >
                  <span>Commander ce service</span>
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