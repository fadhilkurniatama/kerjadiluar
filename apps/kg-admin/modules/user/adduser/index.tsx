import React from 'react';
import { TextField } from '../../../../../libs/components/atoms/src/inputs/text/index';

const AddUser = () => {
  return (
    <>
      <div className="flex justify-center place-items-center  py-5">
        <div className="bg-white w-full h-full shadow-lg">
          <div className="py-4 px-4 space-y-3 w-full">
            {/* <TextField
              variant="md"
              // control={''}
              className="outline outline-none focus:outline-none !border-2 !border-grey-200"
              type="text"
              label={'Nama Lengkap'}
              name="full_name"
              placeholder={'Masukkan nama lengkap'}
              // defaultValue={getUserMe?.full_name}
              required
            /> */}
          </div>
          <div className="py-4 px-4 space-y-3 w-full">
            <p>
              Nama<span className="text-red-600">*</span>
            </p>
            <input
              type="email"
              name=""
              id=""
              className="w-full  px-3 py-3 border rounded-lg bg-white"
              placeholder="Masukkan Email"
            />
          </div>
          <div className="grid grid-cols-2">
            <div className="py-4 px-4 space-y-3">
              <p>
                Nama<span className="text-red-600">*</span>
              </p>
              <input
                type="email"
                name=""
                id=""
                className="w-full px-3 py-3 border rounded-lg bg-white"
                placeholder="Masukkan Email"
              />
            </div>
            <div className="py-4 px-4 space-y-3">
              <p>
                Email<span className="text-red-600">*</span>
              </p>
              <input
                type="email"
                name=""
                id=""
                className="w-full px-3 py-3 border rounded-lg bg-white"
                placeholder="Masukkan Email"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddUser;
