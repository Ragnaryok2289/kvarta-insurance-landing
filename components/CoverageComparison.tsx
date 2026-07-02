import { Building2, CheckCircle2, Home } from "lucide-react";

const bankItems = [
  "Полис для выполнения условий ипотеки",
  "Защита предмета залога в рамках договора",
  "Подтверждение страхования для оформления или продления",
  "Состав покрытия зависит от банка и программы",
];

const ownerItems = [
  "Ремонт и отделка",
  "Мебель, техника и имущество",
  "Ответственность перед соседями",
  "Дострахование квартиры до полной стоимости",
];

export function CoverageComparison() {
  return (
    <section id="coverage" className="bg-[#FBF4EA] py-12 sm:py-14 lg:py-16">
      <div className="section-shell">
        <div className="max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.08em] text-accent">
            Главное различие
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-navy sm:text-4xl">
            Ипотечный полис и защита квартиры — не всегда одно и то же
          </h2>
          <p className="mt-4 text-base leading-7 text-graphite sm:text-lg">
            Ипотечное страхование чаще всего нужно, чтобы выполнить требования
            банка. Но ремонт, мебель, техника, личные вещи и ответственность
            перед соседями могут не входить в базовый полис. Эти риски можно
            добавить отдельно.
          </p>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <ComparisonColumn icon="bank" title="Что нужно банку" items={bankItems} />
          <ComparisonColumn
            icon="owner"
            title="Что важно владельцу квартиры"
            items={ownerItems}
          />
        </div>
      </div>
    </section>
  );
}

function ComparisonColumn({
  icon,
  title,
  items,
}: {
  icon: "bank" | "owner";
  title: string;
  items: string[];
}) {
  const Icon = icon === "bank" ? Building2 : Home;

  return (
    <article className="rounded-xl border border-[#E9DAC4] bg-white/82 p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-accentSoft text-accent">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="text-xl font-bold text-navy">{title}</h3>
      </div>
      <ul className="mt-5 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-graphite sm:text-base">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
