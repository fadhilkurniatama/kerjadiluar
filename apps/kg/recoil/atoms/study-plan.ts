import {
  DataCard,
  DataTable,
  OptionFaculty,
  OptionSubject,
  StudentSubjectContract,
  TMajorResponse,
} from '../../types/study-plan';
import { atom, selectorFamily } from 'recoil';

export const dataMajorContractState = atom<StudentSubjectContract>({
  key: 'data-major-contract-state',
  default: {
    studentTakenMajor: false,
    dataMajor: {
      id: 'string',
      name: 'string',
      current_semester: 0,
      credit_count: 0,
      head_of_major: 'string',
    },
    dataSubjects: [],
  },
});

export const optionFacultyState = atom<Array<OptionFaculty>>({
  key: 'option-faculty-state',
  default: [
    {
      src: '/icons/rencana-studi/choicefaculty2.svg',
      deskripsi: 'Teknik',
      jumlahstudi: 6,
      slug: '/teknik',
    },
  ],
});

export const optionSubjectState = atom<Array<OptionSubject>>({
  key: 'option-subject-state',
  default: [
    {
      src: '/icons/rencana-studi/choicefaculty2.svg',
      faculty: 'Teknik',
      deskripsi: 'Software Engineering',
      jumlahmatkul: 14,
      sks: 131,
      slug: '/software-engineering',
    },
    {
      src: '/icons/rencana-studi/choicefaculty2.svg',
      faculty: 'Pendidikan',
      deskripsi: 'Seni Engineering',
      jumlahmatkul: 14,
      sks: 131,
      slug: '/seni-engineering',
    },
  ],
});

//seacrch
export const queryOptionSubject = atom({
  key: 'query-option-subject',
  default: '',
});

export const filterOptionSubject = selectorFamily({
  key: 'filter-option-subject',
  get:
    (query: string) =>
    ({ get }) =>
      get(optionSubjectState).filter((item) =>
        item.faculty.toLowerCase().includes(query)
      ),
});

export const dataStudyCardState = atom<Array<DataCard>>({
  key: 'data-card-state-2',
  default: [
    {
      label: 'Jurusan',
      desc: 'Teknik Informatika',
    },
    {
      label: 'Semester Saat ini',
      desc: '1',
    },
    {
      label: 'Total SKS',
      desc: '144',
    },
    {
      label: 'Kepala Prodi',
      desc: 'Rama S.Kom M.Kom',
    },
  ],
});

export const dataTableState = atom<Array<DataTable>>({
  key: 'data-table-state-1',
  default: [
    {
      no: 1,
      matkul: 'Bahasa Inggris',
      img: '/icons/rencana-studi/example1.svg',
      jmlh_mahasiswa: 15,
      kode_matkul: '124ASSA',
      jmlh_sks: 144,
      semester: 1,
      jmlh_pertemuan: 12,
      tindakan_kontrak: 'tambah',
      tindakan_draft: 'hapus',
      tindakan_pretest: 'abc.pdf',
      status: 'disetujui',
      waktu: '13/04/22 | 13.00',
      waktu_selesai: '13/12/23 | 13.00',
    },
    {
      no: 2,
      matkul: 'Kalkulus',
      img: '/icons/rencana-studi/example2.svg',
      jmlh_mahasiswa: 21,
      kode_matkul: '18ASDAF',
      jmlh_sks: 123,
      semester: 4,
      jmlh_pertemuan: 16,
      tindakan_kontrak: 'tambah',
      tindakan_draft: 'hapus',
      tindakan_pretest: 'Upload',
      status: 'diproses',
      waktu: '13/01/19 | 13.00',
      waktu_selesai: '11/03/24 | 16.00',
    },
  ],
});

export const PopupModalConfirmCard = atom({
  key: 'modal-popup-confirm-card-2',
  default: false,
});

export const PopupModalAddStudy = atom({
  key: 'modalPopup-addStudy-studyContract',
  default: false,
});

export const PopupModalSuccessConversi = atom({
  key: 'modalPopup-successConversi-studyContract',
  default: false,
});

export const PopupModalConfirmStatus = atom({
  key: 'modalPopup-confirmStatus-studyContract',
  default: false,
});
