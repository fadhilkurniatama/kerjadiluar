'use client';

import { FC } from 'react';
import { LayoutFooter } from '../../components/footer/footer-layout/footer';
// import ArticleSection from './article/section';
// import BannerSection from './banner/section';
// import BootcampSection from './bootcamp/section';
import FacultySection from './faculty/section';
import { FaqSection } from './faq';
// import GlimpseSection from './glimpse/section';
import HeroSection from './hero/section';
import InvitationSection from './invitation/section';
// import PartnerSection from './partner/section';
// import ProgramSection from './program/section';
import { TestimonySection } from './testimony';
// import PlayStoreSection from './play-store/section';
import JenisPekerjaanSection from './jenis-pekerjaan/section';
import LayananDukunganSection from './layanan-dukungan/section';
import TimelineSection from './timeline/section';
import AboutSection from './about/section';
import WorkflowSection from './workflow/section';
import BenefitSection from './benefit/section';
import QuotaSection from './quota/section';
import CompetencySection from './competency/section';
import TrainingProgramSection from './training-program/section';
import CareerSection from './career/section';
import PaketSection from './paket/section';

export const LandingPageModules: FC = () => {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <CareerSection />
      <BenefitSection />
      <LayananDukunganSection />
      <WorkflowSection />
      <TrainingProgramSection />
      <FacultySection /> {/* INI YG SERTIFIKASI */}
      <QuotaSection />
      <PaketSection />
      <CompetencySection />
      <PaketSection />
      {/*  */}
      {/* 3 dibawah ini tambahan */}
      {/* <JenisPekerjaanSection /> */}
      {/* <TimelineSection /> */}
      {/* <TestimonySection /> */}
      {/*  */}
      {/* <InvitationSection /> */}
      {/* <PlayStoreSection /> */}
      {/* <BootcampSection /> */}
      {/* <ProgramSection />
      {/* <GlimpseSection /> */}
      {/* <BannerSection /> */}
      {/* <PartnerSection /> */}
      {/* <ArticleSection /> */}
      <FaqSection />
      <LayoutFooter />
    </>
  );
};
