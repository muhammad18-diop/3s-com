import { Button } from "flowbite-react";

const faqs = [
  {
    question: "Comment demander un devis pour un projet ou une commande ?",
    answer:
      "Vous pouvez cliquer sur « Demander un devis » depuis n'importe quel pôle d'expertise ou accéder à notre page de contact. Précisez le type de support, la quantité souhaitée, vos dimensions ou finitions ainsi que votre échéance.",
  },
  {
    question: "Puis-je commander en petite quantité ou uniquement en gros volume ?",
    answer:
      "Nous nous adaptons à vos besoins : impression numérique pour les séries courtes ou urgentes, impression offset et marquage textile pour les volumes plus importants, ainsi que des réalisations sur mesure pour les professionnels et les particuliers.",
  },
  {
    question: "Devez-vous obligatoirement recevoir des fichiers prêts à imprimer ?",
    answer:
      "Non. Si vous disposez déjà de vos visuels (PDF haute définition, AI, EPS, PNG), nous les vérifions avant production. Si vous partez d'une simple idée ou d'un logo, notre équipe peut vous accompagner dans la mise en page et la préparation graphique.",
  },
  {
    question: "Proposez-vous la livraison des commandes ?",
    answer:
      "Oui. Nous assurons la livraison de vos supports imprimés, articles personnalisés et équipements événementiels directement dans vos locaux ou sur le lieu de votre événement, selon les modalités convenues lors de votre commande.",
  },
];

export default function ServicesFAQ() {
  return (
    <section className="border-t border-gray-200 bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* HEADER */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#243C91]">
              Questions fréquentes
            </p>

            <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              Les réponses à vos questions sur
              <span className="text-[#243C91]"> nos prestations.</span>
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600">
              Retrouvez les informations essentielles sur nos modalités de
              devis, la préparation de vos visuels et l'organisation des
              livraisons avec 3S COM & SERVICES.
            </p>
          </div>

          <div className="shrink-0">
            <Button
              href="/contact"
              className="!bg-[#243C91] p-3 font-medium text-white hover:!bg-[#1B2D70]"
            >
              Poser une question
            </Button>
          </div>
        </div>

        {/* FAQ GRID */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {faqs.map((item, index) => (
            <div
              key={item.question}
              className="rounded-xl border border-gray-200 bg-gray-50 p-7 transition duration-200 hover:border-[#243C91]/40 hover:bg-white"
            >
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#243C91]/10 text-xs font-bold text-[#243C91]">
                  0{index + 1}
                </span>

                <div>
                  <h3 className="text-base font-bold leading-snug text-gray-900">
                    {item.question}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}