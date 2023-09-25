export type TPenyaluranKerjaResponse = {
  data: [
    {
      id: string;
      position: string;
      company: string;
      company_logo: string;
      location: string;
      min_salary: number;
      max_salary: number;
      workhour_start: string;
      workhour_end: string;
      workday: string[];
      experience: string;
      description: string[];
      type: string;
      tag: string;
      closing_date: string;
    }
  ];
};

type TMetaItem = {
  code: number;
  status: string;
  message: string;
};

type TMetaResponse = {
  page: number;
  per_page: number;
  page_size: number;
  total_data: number;
  events: Array<TEventItem>;
} & TMetaItem;

export interface CardJobListProps {
  title?: string;
  desc?: string;
  image?: string;
  location?: string;
  min_salary?: string;
  max_salary?: string;
  type?: string;
  time?: string;
}
