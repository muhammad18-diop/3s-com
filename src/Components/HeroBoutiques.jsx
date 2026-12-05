import { Button } from "flowbite-react";

const highlights = [
  "Machines numériques, DTF, UV DTF & presses",
  "Installation & mise en route",
  "Formation pratique en infographie",
];

export default function MachinesFormationHero() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:py-20 lg:grid-cols-2 lg:px-8">

        {/* Text content */}
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
            Équipements, mise en service & formation
          </p>

          <h1 className="max-w-xl text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-[56px]">
            Vente de machines numériques,
            <span className="text-[#243C91]">
              {" "}installation et formation en infographie.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-gray-600">
            <strong className="font-semibold text-gray-900">
              3S COM & SERVICES
            </strong>{" "}
            accompagne les créateurs, ateliers et entreprises avec des
            équipements d'impression, de marquage et de découpe, leur
            installation sur site ainsi qu'une formation pratique en
            infographie pour maîtriser vos supports[cite: 1, 2].
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              href="#machines-catalogue"
              className="!bg-[#243C91] p-3 font-medium text-white hover:!bg-[#1B2D70]"
            >
              Découvrir nos machines
            </Button>

            <Button
              href="/contact?sujet=machines-installation-formation"
              color="light"
              className="border border-gray-300 p-3 font-medium text-gray-900"
            >
              Demander un devis
            </Button>
          </div>

          {/* Highlights */}
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-gray-200 pt-6">
            {highlights.map((item) => (
              <span key={item} className="text-sm font-medium text-gray-700">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Visual */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
          <img
            src="https://plus.unsplash.com/premium_photo-1661770023437-4620d3820de4?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="Travail de conception graphique et contrôle couleur en studio pour 3S COM & SERVICES"
            className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[480px]"
          />

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 bg-white px-6 py-4">
            <div className="flex items-center gap-2.5 text-sm font-medium text-gray-700">
              <span className="h-2.5 w-2.5 rounded-full bg-[#243C91]" />
              <span>Accompagnement technique & infographie</span>
            </div>

            <span className="text-xs font-semibold uppercase tracking-wider text-[#243C91]">
              3S COM & SERVICES
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}