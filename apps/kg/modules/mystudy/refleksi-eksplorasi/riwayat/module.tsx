import { FC, ReactElement } from 'react';

export const RiwayatRefleksiEksplorasiModule: FC<any> = ({
  dataParams,
}): ReactElement => {
  console.log(dataParams);

  return (
    <main className="bg-gray-300">
      <section className="max-w-[1440px] mx-auto lg:pt-12 lg:pb-20">
        <div className="bg-white w-full p-8 rounded-md">
          <h1 className="text-2xl font-semibold mb-4">
            Riwayat Refleksi Eksplorasi
          </h1>
          <p>Pertemuan 1</p>
        </div>
        <div className="w-full flex mt-8 gap-x-6">
          <div className="w-1/3 bg-white">TEST</div>
          <div className="w-2/3 bg-white p-4">
            <div className="flex gap-4 py-2">
              <p>Avatar</p>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Quibusdam natus quos itaque ratione aliquid labore adipisci
                molestias necessitatibus optio ipsum. Consequuntur voluptates
                obcaecati tempore facilis inventore molestiae odio, recusandae
                accusamus officia vel veniam ipsa nihil ducimus, ullam dolorum
                nam eveniet ipsam quo qui laboriosam in excepturi. Distinctio
                doloremque reprehenderit porro.
              </p>
            </div>
            <div className="flex gap-4 py-2">
              <p>Avatar</p>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Quibusdam natus quos itaque ratione aliquid labore adipisci
                molestias necessitatibus optio ipsum. Consequuntur voluptates
                obcaecati tempore facilis inventore molestiae odio, recusandae
                accusamus officia vel veniam ipsa nihil ducimus, ullam dolorum
                nam eveniet ipsam quo qui laboriosam in excepturi. Distinctio
                doloremque reprehenderit porro.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
