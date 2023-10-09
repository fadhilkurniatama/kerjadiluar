'use client';
import { Accordion } from '../../../../../components/accordion/index';
const JobInformation = () => {
  return (
    <div>
      <Accordion idAccordion="job-information" title="Informasi Pekerjaan">
        <div className="bg-white shadow-lg rounded-lg mt-5 w-full p-5">
          <div>
            <div className="w-full grid grid-cols-3 gap-5">
              <div className="cols-left">
                <div className="form-label mb-3">
                  <label className="text-neutral-700 text-[16px] font-semibold">
                    Nama Ayah{' '}
                    <span className="ml-1 font-semibold text-error-600">*</span>
                  </label>
                  <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                    <div className="ml-4 text-neutral-700">anjeng</div>
                  </div>
                </div>
                <div className="form-label mb-3">
                  <label className="text-neutral-700 text-[16px] font-semibold">
                    Nama Ibu{' '}
                    <span className="ml-1 font-semibold text-error-600">*</span>
                  </label>
                  <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                    <div className="ml-4 text-neutral-700">anjeng</div>
                  </div>
                </div>
              </div>
              <div className="cols-middle">
                <div className="form-label mb-3">
                  <label className="text-neutral-700 text-[16px] font-semibold">
                    Pekerjaan Ayah{' '}
                    <span className="ml-1 font-semibold text-error-600">*</span>
                  </label>
                  <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                    <div className="ml-4 text-neutral-700">anjeng</div>
                  </div>
                </div>
                <div className="form-label mb-3">
                  <label className="text-neutral-700 text-[16px] font-semibold">
                    Pekerjaan Ibu{' '}
                    <span className="ml-1 font-semibold text-error-600">*</span>
                  </label>
                  <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                    <div className="ml-4 text-neutral-700">anjeng</div>
                  </div>
                </div>
              </div>
              <div className="cols-right">
                <div className="form-label mb-3">
                  <label className="text-neutral-700 text-[16px] font-semibold">
                    Penghasilan Ayah{' '}
                    <span className="ml-1 font-semibold text-error-600">*</span>
                  </label>
                  <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                    <div className="ml-4 text-neutral-700">anjeng</div>
                  </div>
                </div>
                <div className="form-label mb-3">
                  <label className="text-neutral-700 text-[16px] font-semibold">
                    Penghasilan Ibu{' '}
                    <span className="ml-1 font-semibold text-error-600">*</span>
                  </label>
                  <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                    <div className="ml-4 text-neutral-700">anjeng</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full grid grid-cols-2 gap-5">
              <div className="cols-left">
                <div className="form-label mb-3">
                  <label className="text-neutral-700 text-[16px] font-semibold">
                    Pekerjaan Pribadi{' '}
                    <span className="ml-1 font-semibold text-error-600">*</span>
                  </label>
                  <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                    <div className="ml-4 text-neutral-700">anjeng</div>
                  </div>
                </div>
                <div className="form-label mb-3">
                  <label className="text-neutral-700 text-[16px] font-semibold">
                    Tinggal Dengan{' '}
                    <span className="ml-1 font-semibold text-error-600">*</span>
                  </label>
                  <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                    <div className="ml-4 text-neutral-700">anjeng</div>
                  </div>
                </div>
              </div>
              <div className="cols-right">
                <div className="form-label mb-3">
                  <label className="text-neutral-700 text-[16px] font-semibold">
                    Penghasilan Pribadi{' '}
                    <span className="ml-1 font-semibold text-error-600">*</span>
                  </label>
                  <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                    <div className="ml-4 text-neutral-700">anjeng</div>
                  </div>
                </div>
                <div className="form-label mb-3">
                  <label className="text-neutral-700 text-[16px] font-semibold">
                    Biaya Kuliah Ditanggung Oleh{' '}
                    <span className="ml-1 font-semibold text-error-600">*</span>
                  </label>
                  <div className="outline outline-none focus:outline-none !border-2 !border-grey-200 bg-grey-200 py-2 w-full rounded-md mt-3 ">
                    <div className="ml-4 text-neutral-700">anjeng</div>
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

export default JobInformation;
