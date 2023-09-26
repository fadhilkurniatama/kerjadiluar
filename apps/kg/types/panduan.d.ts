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

export type globalPanduanType = {
  id?: string;
  title?: string;
  href?: string;
}