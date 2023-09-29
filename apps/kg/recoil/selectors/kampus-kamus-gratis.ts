import { selectorFamily } from "recoil";
import { GuideDictionaryState } from "../atoms/kamus-kampus-gratis";

export const filterOptionDictionary = selectorFamily({
    key: "filter-option-dictionary",
    get:
      (query: string) =>
      ({ get }) =>
        get(GuideDictionaryState).filter((item) => (item.slug as unknown as string).includes(query)),
  });