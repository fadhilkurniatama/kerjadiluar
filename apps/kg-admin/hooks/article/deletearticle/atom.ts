import { atom } from 'recoil';

export const selectedArticleId = atom({
  key: 'get-id-article',
  default: '',
});
