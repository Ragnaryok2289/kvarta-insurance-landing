export const ADDONS = [
  {
    id: "liability",
    title: "Ответственность перед соседями",
    shortTitle: "Ответственность",
    description:
      "Если из-за аварии в вашей квартире пострадает ремонт соседей, этот модуль поможет покрыть расходы.",
    caseText:
      "Протечка стиральной машины, залив квартиры ниже, повреждение потолка и стен у соседей.",
  },
  {
    id: "renovation",
    title: "Ремонт и отделка",
    shortTitle: "Ремонт",
    description:
      "Защита отделки, встроенных элементов, покрытия стен, пола и потолка.",
    caseText:
      "Залив, пожар или другая авария повредили ремонт, который делали за свои деньги.",
  },
  {
    id: "property",
    title: "Мебель, техника и имущество",
    shortTitle: "Имущество",
    description:
      "Защита вещей внутри квартиры: мебели, бытовой техники и другого имущества.",
    caseText:
      "После залива или пожара пострадала техника, мебель или личные вещи.",
  },
  {
    id: "full-value",
    title: "Дострахование квартиры до полной стоимости",
    shortTitle: "Дострахование",
    description:
      "Если ипотечный полис ориентирован на остаток долга, можно дополнительно защитить квартиру ближе к её реальной стоимости.",
    caseText: "Долг перед банком уменьшается, но квартира остаётся дорогим активом.",
  },
] as const;

export type Addon = (typeof ADDONS)[number];
export type AddonId = Addon["id"];

export const ADDON_BY_ID = ADDONS.reduce(
  (accumulator, addon) => {
    accumulator[addon.id] = addon;
    return accumulator;
  },
  {} as Record<AddonId, Addon>,
);
