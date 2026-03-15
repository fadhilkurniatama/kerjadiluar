import { FC } from 'react';
import type { TabKey } from '../landing-about';
import { brand, TabContent } from '../constant';

interface Props {
  active: TabKey;
}

const ContentCard: FC<Props> = ({ active }) => {
  const activeContent = TabContent[active];

  return (
    <div className="rounded-3xl bg-neutral-100 p-5 sm:p-7 md:p-10">
      <h2 className="text-2xl md:text-3xl font-bold">
        {activeContent.title} <span className="text-red-base">{brand}</span>
      </h2>

      {activeContent.desc && (
        <p className="mt-4 md:mt-6 leading-relaxed font-medium text-justify">
          {activeContent.desc}
        </p>
      )}
      {activeContent.list && (
        <ol className="mt-4 md:mt-6 list-decimal pl-5 space-y-3 font-medium text-justify">
          {activeContent.list.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ol>
      )}
    </div>
  );
};

export default ContentCard;
