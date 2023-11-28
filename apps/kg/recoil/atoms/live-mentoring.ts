import { TLiveMentoringResponse } from "../../types/livementoring";
import { atom } from "recoil";

export const liveMentoringDataState = atom<TLiveMentoringResponse>({
  key: "live-mentoring",
  default: {
    code: 0,
    status: "",
    message: "",
    data: [],
  },
});