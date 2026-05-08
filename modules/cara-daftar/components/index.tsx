'use client';

import { FC, ReactElement } from 'react';
import { TCaraDaftarItem } from '../../../hooks/cara-daftar/type.d';
import {
  UserPlus, ListChecks, GraduationCap, Building2, Plane,
  FileText, Shield, CheckCircle, ClipboardList, Briefcase,
  Globe, Award, Heart, Star, LucideIcon,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  UserPlus,
  ListChecks,
  GraduationCap,
  Building2,
  Plane,
  FileText,
  Shield,
  CheckCircle,
  ClipboardList,
  Briefcase,
  Globe,
  Award,
  Heart,
  Star,
};

export const StepCard: FC<TCaraDaftarItem> = (props): ReactElement => {
  const { step_number, title, description, icon, is_required } = props;
  const IconComponent = ICON_MAP[icon];

  return (
    <div className="relative flex gap-6 group">
      <div className="relative flex flex-col items-center">
        <div
          className={`relative z-10 flex items-center justify-center w-16 h-16 rounded-full text-2xl transition-all duration-300 group-hover:scale-110 ${
            is_required
              ? 'bg-red-base text-white shadow-lg shadow-red-base/30'
              : 'bg-yellow-400 text-white shadow-lg shadow-yellow-400/30'
          }`}
        >
          {IconComponent ? <IconComponent className="w-7 h-7" /> : <span className="text-lg font-bold">{step_number}</span>}
        </div>
        <div className="w-0.5 h-full bg-gradient-to-b from-neutral-300 to-transparent mt-2" />
      </div>

      <div className="flex-1 pb-12">
        <div
          className={`relative bg-white rounded-2xl p-6 shadow-md border-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
            is_required
              ? 'border-red-base/20 hover:border-red-base'
              : 'border-yellow-400/20 hover:border-yellow-400'
          }`}
        >
          {is_required && (
            <div className="absolute top-4 right-4 bg-red-base text-white text-[10px] font-bold uppercase px-2 py-1 rounded-full">
              Wajib
            </div>
          )}

          <div
            className={`inline-block text-[12px] font-bold uppercase tracking-widest mb-2 ${
              is_required ? 'text-red-base' : 'text-yellow-600'
            }`}
          >
            Step {step_number}
          </div>

          <h3 className="text-neutral-900 text-xl font-extrabold mb-3">{title}</h3>
          <p className="text-neutral-600 text-[14px] leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
};
