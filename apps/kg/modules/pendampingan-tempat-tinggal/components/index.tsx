import { FC, ReactElement } from 'react';

export const PendampinganTempatTinggalHeroSection: FC = (): ReactElement => {
  return (
    <div className="bg-gradient-to-r from-red-600 to-red-800 rounded-2xl p-8 md:p-12 text-white">
      <h1 className="text-2xl md:text-4xl font-bold mb-4">Pendampingan &amp; Tempat Tinggal</h1>
      <p className="text-base md:text-lg text-white/80 max-w-2xl">
        Layanan pendampingan dan bantuan tempat tinggal di luar negeri
      </p>
    </div>
  );
};

export const PendampinganTempatTinggalCard: FC<{ item: any }> = ({ item }): ReactElement => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6 hover:shadow-md transition-shadow">
      {/* TODO: Implement card design */}
      <h3 className="font-semibold text-lg text-neutral-900">{item?.title || item?.name}</h3>
      <p className="text-sm text-neutral-500 mt-2 line-clamp-2">{item?.description}</p>
    </div>
  );
};
