import React from 'react';

const WelcomeState = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-gray-50 h-full">
      <div className="text-center">
        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
        <h2 className="mt-2 text-lg font-medium text-gray-900">Tidak ada chat yang dipilih</h2>
        <p className="mt-1 text-sm text-gray-500">Pilih percakapan untuk memulai chatting</p>
      </div>
    </div>
  );
};

export default WelcomeState;