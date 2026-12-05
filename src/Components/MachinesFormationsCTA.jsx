import { Button } from "flowbite-react";

const benefits = [
  "Conseil avant achat selon votre activité",
  "Installation, réglages & prise en main",
  "Formation pratique en infographie",
];

export default function MachinesFormationCta() {
  return (
    <section className="border-t border-gray-200 bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        <div className="rounded-2xl border border-gray-200 bg-gray-50 px-6 py-10 sm:px-10 md:py-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">

            {/* Text content */}
            <div className="lg:col-span-8">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
                Projet équipement & montée en compétences
              </p>

              <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
                Prêt à équiper votre atelier ou
                <span className="text-[#243C91]"> à vous former en infographie ?</span>
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600">
                Échangez avec{" "}
                <strong className="font-semibold text-gray-900">
                  3S COM & SERVICES
                </strong>{" "}
                pour étudier vos besoins en machines numériques, planifier une
                installation ou organiser une session de formation adaptée à vos
                objectifs.
              </p>

              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5">
                {benefits.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm font-medium text-gray-700"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#243C91]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
              <Button
                href="/contact?sujet=devis-machines-formation"
                className="!bg-[#243C91] p-3 font-medium text-white hover:!bg-[#1B2D70]"
              >
                Demander un devis personnalisé
              </Button>

              <Button
                href="/services"
                color="light"
                className="border border-gray-300 p-3 font-medium text-gray-900"
              >
                Découvrir nos services d'impression
              </Button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}