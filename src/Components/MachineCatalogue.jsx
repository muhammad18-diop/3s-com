import { useState } from "react";
import { Badge, Button } from "flowbite-react";

const shopCategories = [
  { id: "all", label: "Toutes les machines (11)" },
  { id: "impression", label: "Impression & Transfert" },
  { id: "presses", label: "Presses thermiques" },
  { id: "textile", label: "Textile & Marquage" },
  { id: "decoupe-laser", label: "Découpe, CNC & Laser" },
];

const machinesShopItems = [
  {
    id: "imprimante-dtf",
    name: "Imprimante DTF (Direct To Film)",
    category: "impression",
    categoryLabel: "Impression & Transfert",
    availability: "Sur commande",
    shortDesc:
      "Impression textile haute définition sur film transfert pour coton, polyester et tissus clairs ou foncés.",
    highlights: [
      "Rendu couleurs haute densité",
      "Compatible multi-textiles",
      "Installation & prise en main",
    ],
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Large_format_digital_printer.jpg?width=1000",
    alt: "Imprimante numérique DTF et transfert film chez 3S COM & SERVICES",
  },
  {
    id: "imprimante-uv-dtf",
    name: "Imprimante UV DTF",
    category: "impression",
    categoryLabel: "Impression & Transfert",
    availability: "Sur commande",
    shortDesc:
      "Solution d'impression UV transfert à froid pour personnaliser objets rigides, emballages, verre, métal et plastique.",
    highlights: [
      "Adhérence forte sur supports rigides",
      "Effet vernis relief",
      "Mise en route sur site",
    ],
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Large_Format_Printer_for_Public_%26_Staff_Use_(37866519055).jpg?width=1000",
    alt: "Imprimante UV DTF grand format pour marquage sur objets et supports rigides",
  },
  {
    id: "imprimante-numerique",
    name: "Imprimante Numérique Grand Format",
    category: "impression",
    categoryLabel: "Impression & Transfert",
    availability: "Sur commande",
    shortDesc:
      "Production rapide sur bâche, vinyl adhésif, one way, papier dos bleu, transparent et flex.",
    highlights: [
      "Qualité grand format",
      "Supports intérieurs & extérieurs",
      "Calibrage couleur inclus",
    ],
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Large_format_digital_printer.jpg?width=1000",
    alt: "Imprimante numérique grand format pour bâche, vinyle et supports publicitaires",
  },
  {
    id: "presse-tshirt",
    name: "Presse Tee-Shirt Thermique",
    category: "presses",
    categoryLabel: "Presses thermiques",
    availability: "Disponible",
    shortDesc:
      "Presse à chaud à plateau plat pour le transfert DTF, flex, flocage et sublimation sur t-shirts, polos et maillots.",
    highlights: [
      "Contrôle digital température & temps",
      "Pression uniforme",
      "Prise en main immédiate",
    ],
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/A_graphic_designer_transferring_an_impression_on_to_a_shirt_with_heat_press.jpg?width=1000",
    alt: "Presse thermique à chaud pour transfert sur tee-shirt",
  },
  {
    id: "presse-tasse",
    name: "Presse à Tasse (Mugs)",
    category: "presses",
    categoryLabel: "Presses thermiques",
    availability: "Disponible",
    shortDesc:
      "Presse chauffante cylindrique avec régulateur numérique pour la personnalisation de mugs et tasses publicitaires.",
    highlights: [
      "Boîtier de contrôle digital",
      "Chauffe rapide et homogène",
      "Idéal goodies & cadeaux",
    ],
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Heat_press_for_fabirc_screen_printing.jpg?width=1000",
    alt: "Presse thermique avec contrôleur digital pour personnalisation de mugs et supports",
  },
  {
    id: "presse-casquette",
    name: "Presse à Casquette",
    category: "presses",
    categoryLabel: "Presses thermiques",
    availability: "Disponible",
    shortDesc:
      "Plateau incurvé spécialement conçu pour le marquage net des casquettes et visières sans déformation.",
    highlights: [
      "Plateau courbé ergonomique",
      "Réglage précis de la chauffe",
      "Compacte pour atelier",
    ],
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Heat_press_for_fabirc_screen_printing.jpg?width=1000",
    alt: "Presse thermique pour marquage de casquettes et textiles",
  },
  {
    id: "machine-broderie",
    name: "Machine à Broder Numérique",
    category: "textile",
    categoryLabel: "Textile & Marquage",
    availability: "Sur commande",
    shortDesc:
      "Broderie haute précision pour logos d'entreprise sur polos, chemises, tenues de travail, blousons et casquettes.",
    highlights: [
      "Broderie multi-couleurs",
      "Tenue durable au lavage",
      "Formation logiciel incluse",
    ],
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Industrial_embroidery_machine.jpg?width=1000",
    alt: "Machine à broder numérique industrielle multi-têtes",
  },
  {
    id: "equipement-serigraphie",
    name: "Équipement de Sérigraphie",
    category: "textile",
    categoryLabel: "Textile & Marquage",
    availability: "Disponible",
    shortDesc:
      "Carrousel et matériel de sérigraphie pour l'impression en série sur textiles, sacs et supports promotionnels.",
    highlights: [
      "Idéal moyennes & grandes séries",
      "Repérage précis des cadres",
      "Accompagnement technique",
    ],
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Screen_Printing_machine.jpg?width=1000",
    alt: "Carrousel de sérigraphie multi-postes pour impression textile",
  },
  {
    id: "machine-cnc",
    name: "Fraiseuse / Découpeuse CNC",
    category: "decoupe-laser",
    categoryLabel: "Découpe, CNC & Laser",
    availability: "Sur commande",
    shortDesc:
      "Usinage et découpe numérique de précision pour enseignes, lettres boîtiers, panneaux PVC, Alucobond et bois.",
    highlights: [
      "Découpe grand format rigide",
      "Précision millimétrique",
      "Installation & formation sur site",
    ],
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/DMS_CNC_router_at_SITU_Fabrication_(12480).jpg?width=1000",
    alt: "Fraiseuse et découpeuse CNC grand format en atelier",
  },
  {
    id: "marqueur-laser",
    name: "Marqueur Laser de Précision",
    category: "decoupe-laser",
    categoryLabel: "Découpe, CNC & Laser",
    availability: "Disponible",
    shortDesc:
      "Gravure et marquage permanent haute vitesse sur métal, plastique, stylos, plaques, trophées et goodies.",
    highlights: [
      "Marquage indélébile haute finesse",
      "Colonne réglable en hauteur",
      "Tests et prise en main inclus",
    ],
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Fiber_laser_Cutting_machine.jpg?width=1000",
    alt: "Machine laser fibre de gravure et découpe de précision",
  },
  {
    id: "plotter-predecoupe",
    name: "Plotter de Prédécoupe",
    category: "decoupe-laser",
    categoryLabel: "Découpe, CNC & Laser",
    availability: "Disponible",
    shortDesc:
      "Découpe de précision pour vinyle adhésif, flex thermocollant, stickers, étiquettes et marquage vitrine/véhicule.",
    highlights: [
      "Repérage optique des contours",
      "Vitesse et finesse de coupe",
      "Compatible flex & vinyle",
    ],
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Illustration_flex-foil_cutting-plotter_english.svg?width=1000",
    alt: "Plotter de prédécoupe pour vinyle adhésif et flex thermocollant",
  },
];

export default function MachinesBoutique() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMachines = machinesShopItems.filter((machine) => {
    const matchCategory =
      selectedCategory === "all" || machine.category === selectedCategory;
    const matchSearch =
      machine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      machine.shortDesc.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <section
      id="boutique-machines"
      className="border-t border-gray-200 bg-gray-50 py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* HEADER */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
              Boutique Équipements & Machines
            </p>
            <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              Machines numériques disponibles
              <span className="text-[#243C91]"> à la vente.</span>
            </h2>
            <p className="mt-3 text-base leading-7 text-gray-600">
              Commandez directement votre machine auprès de{" "}
              <strong className="font-semibold text-gray-900">
                3S COM & SERVICES
              </strong>
              . Chaque équipement peut être livré avec{" "}
              <strong className="font-semibold text-gray-900">
                installation sur site et formation en infographie
              </strong>
              .
            </p>
          </div>

          {/* Barre de recherche rapide */}
          <div className="w-full lg:w-72">
            <label htmlFor="search-machine" className="sr-only">
              Rechercher une machine
            </label>
            <input
              id="search-machine"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher (DTF, laser, presse...)"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-[#243C91] focus:ring-[#243C91]"
            />
          </div>
        </div>

        {/* FILTRES PAR FAMILLE */}
        <div
          role="tablist"
          aria-label="Filtrer les machines de la boutique"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {shopCategories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#243C91] text-white shadow-xs"
                    : "border border-gray-200 bg-white text-gray-700 hover:border-[#243C91]/40 hover:text-[#243C91]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* GRILLE DES MACHINES À VENDRE */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMachines.map((machine) => (
            <article
              key={machine.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-200 hover:-translate-y-1 hover:border-[#243C91]/40 hover:shadow-md"
            >
              <div>
                {/* Image + Badge disponibilité */}
                <div className="relative h-48 w-full overflow-hidden border-b border-gray-200 bg-gray-100">
                  <img
                    src={machine.image}
                    alt={machine.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-2">
                    <Badge color="info">{machine.categoryLabel}</Badge>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold shadow-xs ${
                        machine.availability === "Disponible"
                          ? "bg-emerald-600 text-white"
                          : "bg-gray-900/85 text-white"
                      }`}
                    >
                      {machine.availability}
                    </span>
                  </div>
                </div>

                {/* Contenu produit */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900">
                    {machine.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {machine.shortDesc}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-gray-100 pt-3.5">
                    {machine.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-medium text-gray-700"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#243C91]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Pied de carte : Tarif sur demande + Bouton commander */}
              <div className="border-t border-gray-200/80 bg-gray-50/60 px-6 py-4">
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="font-medium text-gray-500">Tarif :</span>
                  <span className="font-bold text-[#243C91]">
                    Sur devis (Installation + Formation dispo)
                  </span>
                </div>

                <div className="flex gap-2">
                  <Button
                    href={`/contact?sujet=achat-machine&machine=${encodeURIComponent(
                      machine.name
                    )}`}
                    className="w-full !bg-[#243C91] font-medium text-white hover:!bg-[#1B2D70]"
                  >
                    Commander / Demander le prix
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Aucun résultat */}
        {filteredMachines.length === 0 && (
          <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-8 text-center">
            <p className="text-sm font-medium text-gray-700">
              Aucune machine ne correspond à votre recherche.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setSearchTerm("");
              }}
              className="mt-3 text-sm font-semibold text-[#243C91] hover:underline"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>
    </section>
  );
}