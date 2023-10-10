import { atom } from 'recoil';

export const articleState = atom({
  key: 'article-data',
  default: [],
});
