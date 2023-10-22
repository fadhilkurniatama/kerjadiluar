'use client';
import Image from 'next/image';
import { Accordion } from '../../../../../components/accordion/index';

const FileInformation = () => {
  return (
    <div>
      <Accordion idAccordion="file-information" title="Pemberkasan">
        <div className="bg-white shadow-lg rounded-lg mt-5 w-full p-5">
          <div className="w-full grid grid-cols-2 gap-5">
            <div className="cols-left">
              <div className="form-label mb-3">
                <label className="text-neutral-700 text-[16px] font-semibold">
                  Kartu Tanda Penduduk (KTP){' '}
                  <span className="ml-0.5 font-semibold text-error-600">*</span>
                </label>
                <div className="flex justify-between items-center px-4 outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                  <div className="flex items-center gap-4">
                    <Image
                      src={'/assets/pdf.svg'}
                      alt="pdf"
                      width={20}
                      height={20}
                    />
                    <p className="text-neutral-700 text-[16px] font-normal">
                      KTP.pdf{' '}
                      <span className="ml-0.5 font-semibold text-error-600">
                        *
                      </span>
                    </p>
                  </div>
                  <Image
                    src={'/assets/ic-download.svg'}
                    alt="pdf"
                    width={20}
                    height={20}
                    className="cursor-pointer"
                  />
                </div>
              </div>
              <div className="form-label mb-3">
                <label className="text-neutral-700 text-[16px] font-semibold">
                  Ijazah Terakhir{' '}
                  <span className="ml-0.5 font-semibold text-error-600">*</span>
                </label>
                <div className="flex justify-between items-center px-4 outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                  <div className="flex items-center gap-4">
                    <Image
                      src={'/assets/pdf.svg'}
                      alt="pdf"
                      width={20}
                      height={20}
                    />
                    <p className="text-neutral-700 text-[16px] font-normal">
                      IjazahS1.pdf{' '}
                      <span className="ml-0.5 font-semibold text-error-600">
                        *
                      </span>
                    </p>
                  </div>
                  <Image
                    src={'/assets/ic-download.svg'}
                    alt="pdf"
                    width={20}
                    height={20}
                    className="cursor-pointer"
                  />
                </div>
              </div>
              <div className="form-label mb-3">
                <label className="text-neutral-700 text-[16px] font-semibold">
                  Kartu Keluarga (KK){' '}
                  <span className="ml-0.5 font-semibold text-error-600">*</span>
                </label>
                <div className="flex justify-between items-center px-4 outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                  <div className="flex items-center gap-4">
                    <Image
                      src={'/assets/pdf.svg'}
                      alt="pdf"
                      width={20}
                      height={20}
                    />
                    <p className="text-neutral-700 text-[16px] font-normal">
                      KK.pdf{' '}
                      <span className="ml-0.5 font-semibold text-error-600">
                        *
                      </span>
                    </p>
                  </div>
                  <Image
                    src={'/assets/ic-download.svg'}
                    alt="pdf"
                    width={20}
                    height={20}
                    className="cursor-pointer"
                  />
                </div>
              </div>
            </div>
            <div className="cols-right">
              <div className="form-label mb-3">
                <label className="text-neutral-700 text-[16px] font-semibold">
                  Pas Foto{' '}
                  <span className="ml-0.5 font-semibold text-error-600">*</span>
                </label>
                <div className="flex justify-between items-center px-4 outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                  <div className="flex items-center gap-4">
                    <Image
                      src={'/assets/pdf.svg'}
                      alt="pdf"
                      width={20}
                      height={20}
                    />
                    <p className="text-neutral-700 text-[16px] font-normal">
                      PasFoto.pdf{' '}
                      <span className="ml-0.5 font-semibold text-error-600">
                        *
                      </span>
                    </p>
                  </div>
                  <Image
                    src={'/assets/ic-download.svg'}
                    alt="pdf"
                    width={20}
                    height={20}
                    className="cursor-pointer"
                  />
                </div>
              </div>
              <div className="form-label mb-3">
                <label className="text-neutral-700 text-[16px] font-semibold">
                  Transkrip Nilai Terbaru{' '}
                  <span className="ml-0.5 font-semibold text-error-600">*</span>
                </label>
                <div className="flex justify-between items-center px-4 outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                  <div className="flex items-center gap-4">
                    <Image
                      src={'/assets/pdf.svg'}
                      alt="pdf"
                      width={20}
                      height={20}
                    />
                    <p className="text-neutral-700 text-[16px] font-normal">
                      Nilai.pdf{' '}
                      <span className="ml-0.5 font-semibold text-error-600">
                        *
                      </span>
                    </p>
                  </div>
                  <Image
                    src={'/assets/ic-download.svg'}
                    alt="pdf"
                    width={20}
                    height={20}
                    className="cursor-pointer"
                  />
                </div>
              </div>
              <div className="form-label mb-3">
                <label className="text-neutral-700 text-[16px] font-semibold">
                  Surat Rekomendasi{' '}
                  <span className="ml-0.5 font-semibold text-error-600">*</span>
                </label>
                <div className="flex justify-between items-center px-4 outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                  <div className="flex items-center gap-4">
                    <Image
                      src={'/assets/pdf.svg'}
                      alt="pdf"
                      width={20}
                      height={20}
                    />
                    <p className="text-neutral-700 text-[16px] font-normal">
                      SuratRekomendasi.pdf{' '}
                      <span className="ml-0.5 font-semibold text-error-600">
                        *
                      </span>
                    </p>
                  </div>
                  <Image
                    src={'/assets/ic-download.svg'}
                    alt="pdf"
                    width={20}
                    height={20}
                    className="cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Accordion>
    </div>
  );
};

export default FileInformation;
