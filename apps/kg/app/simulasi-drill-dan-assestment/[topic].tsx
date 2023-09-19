import { NextPage } from "next";
import { useRouter } from "next/router";
import { ReactElement } from "react";
import DrillSimulasion from "./page";

const Detail: NextPage = (): ReactElement => {
  const { query } = useRouter();
  console.log(query.slug);
  return <DrillSimulasion />;
};

export default Detail;
