"use client"

import { atom } from "recoil";

export const AdministrationKonversiModalState = atom({
  key: "administration-konversi-modal-state",
  default: false,
});

export const AdministrationKonversiState = atom({
  key: "administration-konversi-state",
  default: false,
});

export const AdministrationStatusState = atom({
  key: "administration-status-state",
  default: "none",
});

export const AdministrationStepState = atom({
  key: "administration-step-state",
  default: 0,
});


// stepper

export const PrivateInformationState = atom({
  key: "private-information-state-babi",
  default: false,
});
export const JobInformationState = atom({
  key: "job-information-state",
  default: false,
});
export const FileInformationState = atom({
  key: "file-information-state",
  default: false,
});