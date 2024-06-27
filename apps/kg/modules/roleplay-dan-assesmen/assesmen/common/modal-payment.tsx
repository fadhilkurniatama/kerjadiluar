import { Dialog, Transition } from '@headlessui/react';
import { usePathname, useRouter } from 'next/navigation';
import { IoIosWarning } from 'react-icons/io';

export default function ModalPayment({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  return (
    <Transition appear show={isOpen}>
      <Dialog
        as="div"
        className="relative z-10 focus:outline-none"
        onClose={() => setIsOpen(!isOpen)}
      >
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto bg-black/10">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              enter="ease-out duration-300"
              enterFrom="opacity-0 transform-[scale(95%)]"
              enterTo="opacity-100 transform-[scale(100%)]"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 transform-[scale(100%)]"
              leaveTo="opacity-0 transform-[scale(95%)]"
            >
              <Dialog.Panel className="sm:!w-[500px] rounded-xl bg-white py-8">
                <>
                  <IoIosWarning size={60} className="text-yellow-500 mx-auto" />
                  <Dialog.Title className="text-center text-xl font-bold">
                    Konfirmasi
                  </Dialog.Title>
                  <Dialog.Description className="text-center text-gray-500 mt-2">
                    Anda akan diarahkan ke menu Konsultasi dan Layanan untuk
                    melakukan pembayaran
                  </Dialog.Description>
                  <div className="flex justify-center gap-4 mt-8 px-8">
                    <button
                      onClick={() => setIsOpen(!isOpen)}
                      className="px-4 py-2 rounded-md text-primary-500 border border-primary-500 w-full"
                    >
                      Batal
                    </button>
                    <button
                      onClick={() => {
                        setIsOpen(!isOpen);
                        router.push(`${pathname}/payment`);
                      }}
                      className="px-4 py-2 rounded-md bg-blue-base text-white w-full"
                    >
                      Bayar
                    </button>
                  </div>
                </>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
