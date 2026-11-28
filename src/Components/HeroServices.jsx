import { Button } from "flowbite-react";

const highlights = [
  "Impression offset & numérique",
  "Signalétique & branding",
  "Sérigraphie, broderie & livraison",
];

export default function ServicesHero() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:py-20 lg:grid-cols-2 lg:px-8">

        {/* Text content */}
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
            Nos services & expertises
          </p>

          <h1 className="max-w-xl text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-[56px]">
            Des solutions complètes pour
            <span className="text-[#243C91]"> tous vos supports.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-gray-600">
            3S COM & SERVICES réunit l'impression, la communication visuelle, la
            personnalisation textile, la signalétique et la livraison afin de
            répondre à vos besoins professionnels et événementiels en un seul lieu.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              href="#expertises"
              className="!bg-[#243C91] p-3 font-medium text-white hover:!bg-[#1B2D70]"
            >
              Explorer nos expertises
            </Button>

            <Button
              href="/contact"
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

        {/* Image */}
        <div className="overflow-hidden rounded-lg border border-gray-200">
          <img
            src="https://images.unsplash.com/photo-1787647562528-c591a0011510?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="Équipe travaillant sur des nuanciers couleurs et des maquettes imprimées"
            className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[500px]"
          />
        </div>

      </div>
    </section>
  );
}