'use client';

import { FC, ReactElement } from 'react';
import { TStepItem } from '../../../hooks/cara-daftar/constant';

export const StepCard: FC<TStepItem> = (props): ReactElement => {
  const { stepNumber, title, description, icon, isRequired, details } = props;

  return (
    <div className="relative flex gap-6 group">
      {/* Timeline Line */}
      <div className="relative flex flex-col items-center">
        {/* Circle with Icon */}
        <div
          className={`relative z-10 flex items-center justify-center w-16 h-16 rounded-full text-2xl transition-all duration-300 group-hover:scale-110 ${
            isRequired
              ? 'bg-red-base text-white shadow-lg shadow-red-base/30'
              : 'bg-yellow-400 text-white shadow-lg shadow-yellow-400/30'
          }`}
        >
          {icon}
        </div>
        {/* Vertical Line */}
        <div className="w-0.5 h-full bg-gradient-to-b from-neutral-300 to-transparent mt-2" />
      </div>

      {/* Content Card */}
      <div className="flex-1 pb-12">
        <div
          className={`relative bg-white rounded-2xl p-6 shadow-md border-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
            isRequired
              ? 'border-red-base/20 hover:border-red-base'
              : 'border-yellow-400/20 hover:border-yellow-400'
          }`}
        >
          {/* Required Badge */}
          {isRequired && (
            <div className="absolute top-4 right-4 bg-red-base text-white text-[10px] font-bold uppercase px-2 py-1 rounded-full">
              Wajib
            </div>
          )}

          {/* Step Number */}
          <div
            className={`inline-block text-[12px] font-bold uppercase tracking-widest mb-2 ${
              isRequired ? 'text-red-base' : 'text-yellow-600'
            }`}
          >
            Step {stepNumber}
          </div>

          {/* Title */}
          <h3 className="text-neutral-900 text-xl font-extrabold mb-3">
            {title}
          </h3>

          {/* Description */}
          <p className="text-neutral-600 text-[14px] leading-relaxed mb-4">
            {description}
          </p>

          {/* Details List */}
          {details && details.length > 0 && (
            <ul className="space-y-2">
              {details.map((detail, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-[13px] text-neutral-700"
                >
                  <span
                    className={`mt-1 w-1.5 h-1.5 rounded-full shrink-0 ${
                      isRequired ? 'bg-red-base' : 'bg-yellow-400'
                    }`}
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
