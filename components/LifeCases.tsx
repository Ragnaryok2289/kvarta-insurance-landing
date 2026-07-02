import Image from "next/image";
import { ArrowRight, Droplets, PaintBucket, Tv } from "lucide-react";

const textCases = [
  {
    icon: PaintBucket,
    title: "Пострадал новый ремонт",
    text: "Банк смотрит на залог, а владелец — на отделку, которую делал за свои деньги. Ремонт лучше защищать отдельным модулем.",
  },
  {
    icon: Tv,
    title: "В квартире есть техника и мебель",
    text: "Телевизор, техника, мебель и личные вещи обычно не являются главным интересом банка. Их можно добавить в защиту отдельно.",
  },
];

export function LifeCases() {
  return (
    <section id="cases" className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="section-shell">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.08em] text-accent">
              Жизненные кейсы
            </p>
            <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
              Что может случиться уже после оформления ипотеки
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-graphite">
            Эти ситуации чаще волнуют владельца квартиры, а не банк.
          </p>
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <article className="overflow-hidden rounded-xl border border-line bg-paper shadow-[0_16px_40px_rgba(18,48,74,0.08)]">
            <div className="relative aspect-[16/10]">
              <Image
                src="/images/leak-case.png"
                alt="Следы протечки на потолке"
                fill
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white text-accent">
                  <Droplets className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold text-navy">Залили соседей снизу</h3>
              </div>
              <p className="mt-4 text-base leading-7 text-graphite">
                Протечка в ванной или на кухне может повредить ремонт соседей.
                Для таких ситуаций нужна ответственность перед соседями.
              </p>
            </div>
          </article>

          <div className="grid gap-5">
            {textCases.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-xl border border-line bg-white p-5 shadow-[0_14px_35px_rgba(18,48,74,0.06)]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-accentSoft text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-navy">{item.title}</h3>
                  <p className="mt-3 text-base leading-7 text-graphite">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-xl border border-line bg-[#F7FAFB] p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base font-bold text-navy">
            Выберите, какие риски хотите добавить к заявке.
          </p>
          <a
            href="#addons"
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0E263A]"
          >
            Перейти к модулям
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
