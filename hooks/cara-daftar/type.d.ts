export type TCaraDaftarItem = {
  id: number;
  step_number: number;
  title: string;
  description: string;
  icon: string;
  is_required: boolean;
};

export type TCaraDaftarResponse = {
  code: number;
  status: string;
  message: string;
  data: TCaraDaftarItem[];
};
