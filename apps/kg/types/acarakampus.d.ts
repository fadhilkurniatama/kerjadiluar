export interface SideBarProps {
  active?: 'EventList' | 'RegisteredEvent' | 'EventHistory';
}
type TMetaItem = {
  code: number;
  status: string;
  message: string;
};
type TMetaResponse<T> = {
  data: Array<T>;
} & TMetaItem;

export type TEventItem = {
  id: string;
  name: string;
  registration_close_date: string;
  date_start: string;
  date_end: string;
  description: string;
  capacity: number;
  thumbnail: string;
  contact_person_name: string;
  contact_person_phone: string;
  contact_person_email: string;
  type_order: string;
  type_event: string;
};

export type TEventResponse = TMetaResponse<TEventItem>;

export interface CardListProps {
  slug?: string;
  title?: string;
  image?: StaticImageData;
  price?: Gratis | number;
  status?: Terdaftar | Selesai;
  day?: string;
  date?: Date | string;
}

export interface StaticImageData {
  src: string;
  height: number;
  width: number;
  blurDataURL?: string;
  blurWidth?: number;
  blurHeight?: number;
}
