import { atom } from 'recoil';

export const articleState = atom({
  key: 'article-data',
  default: [],
});

export const PopupDeleteOpenArticle = atom({
  key: 'modal-popup-success-1',
  default: false,
});
