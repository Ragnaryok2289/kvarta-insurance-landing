import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const requestFacts = [
  "Новый полис или продление",
  "Дополнительные модули — по желанию",
  "Страховой агент уточнит условия",
];

export function Hero() {
  return (
    <section id="top" className="overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-[1fr_0.92fr]">
        <div>
          <p className="mb-5 inline-flex rounded-md border border-line bg-paper px-3 py-1 text-sm font-semibold text-graphite">
            Ипотечное страхование без лишнего давления
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] text-navy sm:text-5xl">
            Ипотечное страхование для банка — и защита квартиры для вас
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-graphite">
            Оформите полис для ипотеки и при необходимости добавьте защиту
            ремонта, имущества и ответственности перед соседями.
          </p>
          <p className="mt-5 max-w-2xl rounded-lg border border-line bg-paper px-4 py-3 text-base font-medium leading-7 text-graphite">
            Базовый ипотечный полис помогает выполнить требования банка.
            Бытовые риски квартиры можно защитить отдельно.
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-graphite">
            Заявка уйдёт страховому агенту. Он свяжется с вами и уточнит
            условия.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#lead-form"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-navy px-5 py-3 text-base font-bold text-white transition-colors hover:bg-[#0E263A]"
            >
              Оставить заявку
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="#coverage"
              className="focus-ring inline-flex items-center justify-center rounded-md border border-line bg-white px-5 py-3 text-base font-bold text-navy transition-colors hover:border-navy hover:bg-paper"
            >
              Что входит в базовый полис?
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-accentSoft blur-3xl" />
          <div className="relative rounded-xl border border-line bg-[#F7FAFB] p-3 shadow-soft">
            <Image
              src="/images/hero-apartment.png"
              alt="Современная светлая гостиная"
              width={900}
              height={720}
              priority
              className="aspect-[4/3] w-full rounded-lg object-cover"
            />
          </div>
          <div className="relative mt-4 rounded-xl border border-line bg-white p-5 shadow-[0_14px_34px_rgba(18,48,74,0.07)]">
            <p className="text-base font-bold text-navy">Заявка за 2 минуты</p>
            <div className="mt-3 grid gap-2">
              {requestFacts.map((fact) => (
                <div key={fact} className="flex gap-2 text-sm leading-5 text-graphite">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{fact}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
