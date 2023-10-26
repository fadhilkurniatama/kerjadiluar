
import { GuideDictionaryState } from "../../recoil/atoms/kamus-kampus-gratis";
import { DictionaryType } from "../../types/panduan";
import { useRecoilState } from "recoil";

type GuideDictionary = {
  setGuideDictionary: (val: Array<DictionaryType>) => void;
  getGuideDictionary: Array<DictionaryType>;
};

export const useGuideDictionary = (): GuideDictionary => {
  const [get, set] = useRecoilState(GuideDictionaryState);
  return {
    setGuideDictionary: (val: Array<DictionaryType>) => set(val),
    getGuideDictionary: get,
  };
};
