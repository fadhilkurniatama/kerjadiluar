import { atom } from 'recoil';

export const modalOpenState = atom({
  key: 'modalOpenState', // unique ID (with respect to other atoms/selectors)
  default: false, // nilai default
});

export const modalBerhasil = atom({
    key: 'modal-berhasil-state', // unique ID (with respect to other atoms/selectors)
  default: false, // nilai default
})