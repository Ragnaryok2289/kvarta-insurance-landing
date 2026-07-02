export function Footer() {
  return (
    <footer className="border-t border-line bg-paper py-8">
      <div className="section-shell flex flex-col gap-5 text-sm leading-6 text-graphite md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-bold text-navy">Кварта Страхование</p>
          <p>Демонстрационный бренд</p>
        </div>
        <div className="max-w-2xl md:text-right">
          <p>Условия страхования зависят от программы, объекта и требований банка.</p>
          <p>Не является публичной офертой.</p>
          <p className="mt-3">
            Заявка направляется страховому агенту для консультации и расчёта
            условий. Кварта Страхование — демонстрационный бренд для
            тестирования клиентского сценария.
          </p>
        </div>
      </div>
    </footer>
  );
}
