'use client';

import type { FC, ReactElement } from 'react';

import Link from 'next/link';
import Image from 'next/image';
import { TCardPropsSemuaFitur } from '../../../types/semuafitur';

const CardSemuaFitur: FC<TCardPropsSemuaFitur> = ({
  className,
  children,
  title,
  icon,
  src,
  href,
  imgwidth,
  imgheight,
  titleStyle,
  hasImage,
  imgStyle,
  onClick,
}): ReactElement => {
  return (
    <>
      {href ? (
        <Link href={`${href}`}>
          <div
            className={`${className} flex auto p-2 flex-col`}
            onClick={onClick}
          >
            {hasImage && (
              <Image
                className={`object-cover ${imgStyle}`}
                src={src}
                alt="Picture of the author"
                width={60}
                height={60}
                style={{
                  width: '60px',
                  height: '60px',
                }}
              />
            )}
            {icon}
            <h1 className={titleStyle}>{title}</h1>
            <section className="flex">{children}</section>
          </div>
        </Link>
      ) : (
        <div
          className={`${className} flex auto p-4 flex-col cursor-pointer`}
          onClick={onClick}
        >
          {hasImage && (
            <Image
              className={`w-full object-cover ${imgStyle}`}
              src={src}
              alt={title as string}
              width={60}
              height={60}
            />
          )}
          {icon}
          <h1 className={titleStyle}>{title}</h1>
          {children}
        </div>
      )}
    </>
  );
};

export default CardSemuaFitur;
