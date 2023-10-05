import { atom } from 'recoil';

export const remainingTime = atom({
  key: 'remaining-time-quiz',
  default: 100,
});
