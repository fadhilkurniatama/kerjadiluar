import Image from 'next/image';

export default function EmptyState({ text }: { text: string }) {
  return (
    <div className="w-full min-h-[calc(100vh-343px)] flex items-center justify-center">
      <div className="w-fit p-1 lg:p-4 bg-white dark:bg-gray-600 mb-10">
        <div className="mx-auto w-48 h-48 flex items-center justify-center text-6xl text-gray-300">
          ?
        </div>
        <h1 className="text-center">{text}</h1>
      </div>
    </div>
  );
}
