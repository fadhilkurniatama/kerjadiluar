import { ChangeEvent, FC, ReactElement } from 'react';

type BadgesProps = {
  badges: string[];
  inputValue: string;
  handleAddBadge: () => void;
  handleRemoveBadge: (index: number) => void;
  handleInputChange: (e: ChangeEvent<HTMLInputElement>) => void;
  setBadges: (value: string[]) => void;
};

export const Badges: FC<BadgesProps> = ({
  badges,
  inputValue,
  handleAddBadge,
  handleRemoveBadge,
  handleInputChange,
}: BadgesProps): ReactElement => {
  return (
    <div className="space-y-4">
      <div className="flex">
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          className="w-64 p-2 border border-gray-300"
          placeholder="Type and press Enter"
        />
        <button
          onClick={handleAddBadge}
          className="ml-2 p-2 bg-blue-500 text-white"
        >
          Add Badge
        </button>
      </div>

      <div className="flex flex-wrap space-x-2">
        {badges.map((badge, index) => (
          <div
            key={index}
            className="bg-gray-200 p-2 rounded-lg flex items-center space-x-2"
          >
            {badge}
            <button
              onClick={() => handleRemoveBadge(index)}
              className="text-red-600"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
