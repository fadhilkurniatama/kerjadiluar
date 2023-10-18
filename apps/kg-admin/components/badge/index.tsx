'use client';
import { FC, ReactElement, useState } from 'react';

type TInputBagde = {
  children?: React.ReactNode;
};

const InputBadge: FC<TInputBagde> = ({ children }): ReactElement => {
  const [inputText, setInputText] = useState('');
  const [items, setItems] = useState<any>([]);

  const handleInputChange = (e: any) => {
    setInputText(e.target.value);
  };

  const handleInputKeyDown = (e: any) => {
    if (e.key === 'Enter' && inputText.trim() !== '') {
      setItems([...items, inputText]);
      setInputText('');
    }
  };

  return (
    <div className="w-screen h-[80px] flex bg-white justify-center items-center">
      {items.length > 0 && (
        <>
          <div className="flex index-50 gap-5 text-black">
            {items.map((item: any, index: number) => (
              <div
                className={items[index] === 0 ? 'bg-[#8d8d8d]' : 'bg-'}
                key={index}
              >
                {item}
              </div>
            ))}
          </div>
        </>
      )}
      {children}
      <input
        className="w-full opacity-100% h-[80px] text-black"
        type="text"
        value={inputText}
        onChange={handleInputChange}
        onKeyDown={handleInputKeyDown}
      />
    </div>
  );
};

export default InputBadge;
