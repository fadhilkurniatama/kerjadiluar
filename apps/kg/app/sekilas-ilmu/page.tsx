"use client"

import { GlimpseKnowledgeModule } from "apps/kg/modules/sekilas-ilmu";
import { NextPage } from "next";
import { ReactElement } from "react";
import { authOptions } from "../api/auth/[...nextauth]/options";
import { getServerSession } from "next-auth";


const GlimpseOfKnowledgePage: NextPage = (): ReactElement => {

  

  return <GlimpseKnowledgeModule />;
};

export default GlimpseOfKnowledgePage;
