import { ReactNode } from "react";

export type videoGuideTypes = {
  videoId?: string;
  titleVideo?: string;
  descVideo?: string;
  imgVideo?: ReactNode | string;
};

export type DictionaryType = {
  id?: string;
  title?: string;
  description?: string;
  slug?: string;
};

export type bookGuideType = {
  title?: string;
  img?: string;
  href?: string;
}

const bookGuide: bookGuideType = {
  title: "Default Title",
  img: "Default Image URL",
  href: "Default Href URL",
};