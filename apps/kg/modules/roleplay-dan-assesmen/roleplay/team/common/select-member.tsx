import { BsFillPeopleFill } from 'react-icons/bs';

export default function SelectMember({
  text,
  placeholder,
}: {
  text: string;
  placeholder: string;
}) {
  return (
    <div className="flex">
      <div className="flex-shrink-0 z-10 inline-flex items-center py-2.5 px-4 text-sm font-medium text-center text-gray-500 bg-gray-100 border border-gray-300 rounded-s-lg hover:bg-gray-200 focus:ring-4 focus:outline-none focus:ring-gray-100">
        <BsFillPeopleFill className="mr-2" />
        {text}
      </div>
      <select className="appearance-none bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-e-lg border-s-gray-100 dark:border-s-gray-700 border-s-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5">
        <option selected>{placeholder}</option>
        <option value="Rizki Pratama">Rizki Pratama</option>
        <option value="Aryo Bimo">Aryo Bimo</option>
        <option value="Johntol">Johntol</option>
      </select>
    </div>
  );
}
