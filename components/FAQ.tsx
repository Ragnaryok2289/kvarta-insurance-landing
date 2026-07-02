import { CircleHelp } from "lucide-react";

const questions = [
  {
    question: "Ипотечное страхование обязательно?",
    answer:
      "Обычно банк требует страхование по ипотеке. Точный состав зависит от банка, объекта и условий кредита.",
  },
  {
    question: "Базовый ипотечный полис защищает ремонт и мебель?",
    answer:
      "Не всегда. Часто базовый полис ориентирован на требования банка. Ремонт, имущество и ответственность перед соседями могут подключаться отдельно.",
  },
  {
    question: "Можно ли оформить только базовый полис?",
    answer: "Да. Дополнительные модули выбираются по желанию клиента.",
  },
  {
    question: "Можно ли добавить защиту при продлении?",
    answer:
      "Да. При продлении можно рассмотреть дополнительные модули, особенно если у вас есть ремонт, техника, мебель или риск ущерба соседям.",
  },
  {
    question: "Сколько это стоит?",
    answer:
      "Стоимость зависит от квартиры, банка, суммы покрытия и выбранных модулей. После заявки специалист уточнит параметры и рассчитает вариант.",
  },
];

export function FAQ() {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="section-shell">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.08em] text-accent">
            FAQ
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            Частые вопросы
          </h2>
        </div>

        <div className="mt-9 divide-y divide-line rounded-xl border border-line bg-white">
          {questions.map((item, index) => (
            <details key={item.question} className="group p-5" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-bold text-navy">
                <span>{item.question}</span>
                <CircleHelp
                  className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 max-w-3xl text-base leading-7 text-graphite">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
