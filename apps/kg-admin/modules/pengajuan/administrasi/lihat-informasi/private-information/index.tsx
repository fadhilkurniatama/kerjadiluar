'use client';
import { Accordion } from '../../../../../components/accordion/index';
const PrivateInformation = () => {
  return (
    <div>
      <Accordion idAccordion="private-information" title="Informasi Pribadi">
        <div className="bg-white shadow-lg rounded-lg mt-5 w-full p-5">
          <div>
            <div className="flex w-full gap-[55px]">
              <div className="w-full grid grid-cols-2 gap-5">
                <div className="cols-left">
                  <div className="form-label mb-3">
                    <label className="text-neutral-700 text-[16px] font-semibold">
                      Nama Lengkap{' '}
                      <span className="ml-1 font-semibold text-error-600">
                        *
                      </span>
                    </label>
                    <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                      <div className="ml-4 text-neutral-700">anjeng</div>
                    </div>
                  </div>
                  <div className="form-label mb-3">
                    <label className="text-neutral-700 text-[16px] font-semibold">
                      Jenis Kelamin{' '}
                      <span className="ml-1 font-semibold text-error-600">
                        *
                      </span>
                    </label>
                    <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                      <div className="ml-4 text-neutral-700">anjeng</div>
                    </div>
                  </div>
                  <div className="form-label mb-3">
                    <label className="text-neutral-700 text-[16px] font-semibold">
                      Tempat Lahir{' '}
                      <span className="ml-1 font-semibold text-error-600">
                        *
                      </span>
                    </label>
                    <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                      <div className="ml-4 text-neutral-700">anjeng</div>
                    </div>
                  </div>
                  <div className="form-label mb-3">
                    <label className="text-neutral-700 text-[16px] font-semibold">
                      Alamat Lengkap{' '}
                      <span className="ml-1 font-semibold text-error-600">
                        *
                      </span>
                    </label>
                    <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                      <div className="ml-4 text-neutral-700">anjeng</div>
                    </div>
                  </div>
                  <div className="form-label mb-3">
                    <label className="text-neutral-700 text-[16px] font-semibold">
                      NIM atau NPM{' '}
                      <span className="font-normal">(opsional)</span>{' '}
                      <span className="ml-1 font-semibold text-error-600">
                        *
                      </span>
                    </label>
                    <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                      <div className="ml-4 text-neutral-700">anjeng</div>
                    </div>
                  </div>
                  <div className="form-label mb-3">
                    <label className="text-neutral-700 text-[16px] font-semibold">
                      Program Studi{' '}
                      <span className="font-normal">(opsional)</span>{' '}
                      <span className="ml-1 font-semibold text-error-600">
                        *
                      </span>
                    </label>
                    <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                      <div className="ml-4 text-neutral-700">anjeng</div>
                    </div>
                  </div>
                </div>
                <div className="cols-right">
                  <div className="form-label mb-3">
                    <label className="text-neutral-700 text-[16px] font-semibold">
                      Alamat Email{' '}
                      <span className="ml-1 font-semibold text-error-600">
                        *
                      </span>
                    </label>
                    <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                      <div className="ml-4 text-neutral-700">anjeng</div>
                    </div>
                  </div>
                  <div className="form-label mb-3">
                    <label className="text-neutral-700 text-[16px] font-semibold">
                      Nomor Handphone{' '}
                      <span className="ml-1 font-semibold text-error-600">
                        *
                      </span>
                    </label>
                    <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                      <div className="ml-4 text-neutral-700">anjeng</div>
                    </div>
                  </div>
                  <div className="form-label mb-3">
                    <label className="text-neutral-700 text-[16px] font-semibold">
                      Tanggal Lahir{' '}
                      <span className="ml-1 font-semibold text-error-600">
                        *
                      </span>
                    </label>
                    <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                      <div className="ml-4 text-neutral-700">anjeng</div>
                    </div>
                  </div>
                  <div className="form-label mb-3">
                    <label className="text-neutral-700 text-[16px] font-semibold">
                      Pendidikan Terakhir{' '}
                      <span className="ml-1 font-semibold text-error-600">
                        *
                      </span>
                    </label>
                    <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                      <div className="ml-4 text-neutral-700">anjeng</div>
                    </div>
                  </div>
                  <div className="form-label mb-3">
                    <label className="text-neutral-700 text-[16px] font-semibold">
                      Universitas Asal{' '}
                      <span className="font-normal">(opsional)</span>{' '}
                      <span className="ml-1 font-semibold text-error-600">
                        *
                      </span>
                    </label>
                    <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                      <div className="ml-4 text-neutral-700">anjeng</div>
                    </div>
                  </div>
                  <div className="form-label mb-3">
                    <label className="text-neutral-700 text-[16px] font-semibold">
                      Semester <span className="font-normal">(opsional)</span>{' '}
                      <span className="ml-1 font-semibold text-error-600">
                        *
                      </span>
                    </label>
                    <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                      <div className="ml-4 text-neutral-700">anjeng</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Accordion>
    </div>
  );
};

export default PrivateInformation;
