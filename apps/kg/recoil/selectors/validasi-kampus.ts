import { selector } from "recoil";
import { perguruanAsalState, queryPerguruanAsal } from "../atoms/validasi-kampus";

export const filterPerguruanAsal = selector({
    key: "filter-perguruan-asal",
    get: ({ get }) =>
      get(perguruanAsalState).filter((item) =>
        item?.title?.toLowerCase().includes(get(queryPerguruanAsal).toLowerCase()),
      ),
  });