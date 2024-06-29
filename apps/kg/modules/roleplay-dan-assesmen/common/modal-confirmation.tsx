import { Dialog, Transition } from '@headlessui/react';
import { usePathname, useRouter } from 'next/navigation';

export default function ModalConfirmation({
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
              <Dialog.Panel className="sm:!w-[600px] rounded-xl bg-white">
                <Dialog.Title
                  as="h3"
                  className="text-lg font-semibold text-black border-b border-gray-300 px-6 py-5"
                >
                  Konfirmasi
                </Dialog.Title>
                <Dialog.Description className="px-6 pt-4 text-black">
                  <p className="text-lg">
                    Apakah anda yakin ingin mendaftar pada roleplay ini?
                  </p>
                </Dialog.Description>
                <div className="justify-end gap-2 p-6 flex w-full">
                  <button
                    className="px-6 py-2 rounded-md border text-sm"
                    onClick={() => setIsOpen(!isOpen)}
                  >
                    Batal
                  </button>
                  <button
                    className="bg-blue-base text-white px-6 py-2 rounded-md text-sm"
                    onClick={() => {
                      router.push(`${pathname}/detail`);
                    }}
                  >
                    Daftar
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
