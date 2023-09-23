import { selector, selectorFamily } from "recoil";
import { GuideDictionaryState, queryOptionDictionary } from "../atoms/kamus-kampus-gratis";

export const filterOptionDictionary = selectorFamily({
    key: "filter-option-dictionary",
    get:
      (query: string) =>
      ({ get }) =>
        get(GuideDictionaryState).filter((item) => (item.slug as unknown as string).includes(query)),
  });

  export const filterPanduanKamus = selector({
    key: "filter-option-dictionary",
    get: ({ get }) =>
      get(GuideDictionaryState).filter((item) =>
        item?.title?.toLowerCase().includes(get(queryOptionDictionary).toLowerCase()),
      ),
  });