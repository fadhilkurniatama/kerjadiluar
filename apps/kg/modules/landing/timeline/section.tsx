import Image from 'next/image';
import { ContentTimelineSteps } from './constant';

const TimelineSection = () => {
  return (
    <section className="py-12 px-6 md:px-14 lg:px-16">
      <div className="text-center mb-12">
        <h2 className="text-lg sm:text-xl font-semibold text-red-base">
          Alur Pendaftaran kerjadiluar.id
        </h2>
        <p className="text-xl sm:text-2xl font-bold text-red-base">
          Ini dia tahap-tahap pendaftarannya!
        </p>
      </div>

      <div className="overflow-x-auto">
        <div className="relative max-w-6xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-red-base transform -translate-x-1/2 z-0" />

          <div className="flex flex-col gap-5 relative z-10">
            {ContentTimelineSteps.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={item.step}
                  className="grid grid-cols-3 items-center gap-3 sm:gap-6"
                >
                  {isEven ? (
                    <>
                      {/* Gambar kiri */}
                      <div className="flex justify-end">
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={200}
                          height={200}
                          className="rounded-md w-[100px] sm:w-[200px] h-auto object-contain"
                        />
                      </div>

                      {/* Step number tengah */}
                      <div className="flex justify-center items-center relative">
                        <div className="w-14 h-14 sm:w-20 sm:h-20 bg-red-base text-base sm:text-2xl text-white rounded-full flex items-center justify-center font-bold z-10">
                          {item.step}
                        </div>
                      </div>

                      {/* Card kanan */}
                      <div className="bg-red-base text-white w-[160px] sm:w-64 p-3 sm:p-4 rounded-md shadow-md text-xs sm:text-sm">
                        <h3 className="font-semibold mb-2">
                          {item.step}. {item.title}
                        </h3>
                        <ul className="list-disc pl-4 space-y-1">
                          {item.desc.map((d, i) => (
                            <li key={i}>{d}</li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Card kiri */}
                      <div className="flex justify-end">
                        <div className="bg-red-base text-white w-[160px] sm:w-64 p-3 sm:p-4 rounded-md shadow-md text-xs sm:text-sm">
                          <h3 className="font-semibold mb-2">
                            {item.step}. {item.title}
                          </h3>
                          <ul className="list-disc pl-4 space-y-1">
                            {item.desc.map((d, i) => (
                              <li key={i}>{d}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Step number tengah */}
                      <div className="flex justify-center items-center relative">
                        <div className="w-14 h-14 sm:w-20 sm:h-20 bg-red-base text-base sm:text-2xl text-white rounded-full flex items-center justify-center font-bold z-10">
                          {item.step}
                        </div>
                      </div>

                      {/* Gambar kanan */}
                      <div className="flex justify-start">
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={200}
                          height={200}
                          className="rounded-md w-[100px] sm:w-[200px] h-auto object-contain"
                        />
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
