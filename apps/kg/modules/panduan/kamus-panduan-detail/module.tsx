"use client"

import React, { ReactElement } from "react";
import { NextPage } from "next";
import { useParams } from "next/navigation";
import { BaseLayout, BreadCrumb } from "../../../components";
import { Sidebar } from "../kamus-panduan/sidebar/sidebar";
import { ContentSection } from "./content/content";


export const KamusKampusGratisDetailModule: NextPage = (): ReactElement => {
  const params = useParams();
  const EndpointBreadCrumb = params.slug;
  const BreadCrumbEndpoint = [
    {
      name: "Home",
      link: "/",
    },
    {
      name: "Panduan",
      link: "/panduan",
    },
    {
      name: "Kamus",
      link: "/panduan/kamus-kampus-gratis",
    },
    {
      name: `${EndpointBreadCrumb}`,
      link: `/panduan/kamus-kampus-gratis/${EndpointBreadCrumb}`,
    },
  ];

  return (
    <BaseLayout>
    <BreadCrumb items={BreadCrumbEndpoint} />
    <div className="w-full flex flex-col-reverse lg:flex-row">
      <Sidebar />
      <ContentSection/>
    </div>
  </BaseLayout>
  );
};
