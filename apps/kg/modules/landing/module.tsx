'use client';

import { FC } from 'react';
import { LayoutFooter } from '../../components/footer/footer-layout/footer';
import AdvantageSection from './advantage/section';
import ArticleSection from './article/section';
import BannerSection from './banner/section';
import BootcampSection from './bootcamp/section';
import FacultySection from './faculty/section';
import GlimpseSection from './glimpse/section';
import HeroSection from './hero/section';
import InvitationSection from './invitation/section';
import PartnerSection from './partner/section';
import ProgramSection from './program/section';
import { TestimonySection } from './testimony';
import { PalingSeringSection } from '../panduan/landing/paling-sering/palingsering';
import { FaqSection } from './faq';

export const LandingPageModules: FC = () => {
  return (
    <>
      <HeroSection />
      <ProgramSection />
      <BannerSection />
      <BootcampSection />
      <GlimpseSection />
      {/* <AdvantageSection /> */}
      <FacultySection />
      <InvitationSection />
      <TestimonySection />
      <PartnerSection />
      <ArticleSection />
      <FaqSection />
      <LayoutFooter />
    </>
  );
};
