'use client';
import { FC, Fragment, ReactElement, useState } from 'react';
import clsx from 'clsx';
import {
  FieldValues,
  UseControllerProps,
  useController,
} from 'react-hook-form';

type TInputBagde<T extends FieldValues> = UseControllerProps<T> & {
  children?: React.ReactNode;
  label?: string;
  status?: 'success' | 'error' | 'warning' | 'none';
  required?: boolean;
  name: string;
  message?: string;
  placeholder?: string;
};

const InputBadge = <T extends FieldValues>({
  children,
  label,
  status = 'none',
  placeholder,
  ...props
}: TInputBagde<T>): ReactElement => {
  const [inputText, setInputText] = useState('');
  const [items, setItems] = useState<any>([]);

  const handleInputChange = (e: any) => {
    setInputText(e.target.value);
  };

  const handleInputKeyDown = (e: any) => {
    if (e.key === 'Enter' && inputText.trim() !== '') {
      setItems([...items, inputText]);
      setInputText('');
    } else if (
      (e.key === 'Delete' || e.key === 'Backspace') &&
      items.length > 0
    ) {
      // Menghapus item terakhir jika Delete atau Backspace ditekan
      const newItems = [...items];
      newItems.pop();
      setItems(newItems);
    }
  };
  const messageStatus = clsx({
    'text-error-base': status === 'error',
    'text-warning-base': status === 'warning',
    'text-success-base': status === 'success',
    hidden: status === 'none',
  });
  const inputStatus = clsx({
    'focus:ring-1 focus:ring-error-base bg-error-100 placeholder:text-white ring-1 ring-error-base text-sm':
      status === 'error',
    'focus:ring-1 focus:ring-success-base bg-success-100 text-sm':
      status === 'success',
    'focus:ring-1 focus:ring-warning-base bg-warning-100 text-sm':
      status === 'warning',
    'border-[0.5px] border-neutral-400 shadow-sm':
      status === 'none' || status === undefined,
  });
  const { field } = useController({
    ...props,
    rules: {
      required: props.required,
    },
  });

  return (
    <section className="space-y-3">
      <h1 className="font-bold">
        {label}
        <span className="text-warning-700">*</span>
      </h1>
      <div
        className={`overflow-y-clip w-full border-1 h-[40px] rounded-lg flex bg-white justify-center items-center border-[0.5px] border-neutral-400${inputStatus}`}
      >
        {items.length > 0 && (
          <>
            <div className="flex gap-1 text-black px-2 ">
              {items.map((item: any, index: number) => (
                <div
                  className={
                    index % 2 === 0
                      ? 'bg-primary-400 rounded px-1 py-1 text-sm'
                      : 'bg-yellow-400 rounded px-1 py-1 text-sm'
                  }
                  key={index}
                >
                  <span>#{item}</span>
                </div>
              ))}
            </div>
          </>
        )}
        {children}
        <input
          {...{ ...field, ...props }}
          className="w-full opacity-100% h-full focus:outline-none text-black px-2 py-2"
          type="text"
          value={inputText}
          onChange={handleInputChange}
          onKeyDown={handleInputKeyDown}
          placeholder={placeholder}
        />
      </div>
      <span className={`${messageStatus} text-xs`}>{props.message}</span>
    </section>
  );
};

export default InputBadge;
