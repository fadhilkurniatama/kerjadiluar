import { ReactNode } from 'react';

// export type videoGuideTypes = {
//   videoId?: string;
//   titleVideo?: string;
//   descVideo?: string;
//   imgVideo?: ReactNode | string;
// };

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
};

export type globalPanduanType = {
  id?: string;
  title?: string;
  href?: string;
};

export type videoGuideTypesResponse = {
  code: number;
  status: string;
  message: string;
  data: videoGuideTypes[];
};

export type videoGuideTypes = {
  id: string;
  url: string;
  title: string;
  description: string;
  created_at: string;
  updated_at: string;
  videoId: any;
  titleVideo: string;
  descVideo: string;
  videoId: string;
  imgVideo: string;
};

export type TuseVideoPanduan = {
  getVideoData: videoGuideTypesResponse;
  setVideoData: (val: videoGuideTypesResponse) => void;
};
