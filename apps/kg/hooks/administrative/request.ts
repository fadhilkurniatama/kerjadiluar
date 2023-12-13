import { api } from '../../config/api/apiConfig';
import {
    TProvince,
} from '../../types/administrative';

import { ADMINSTRATIVE_PROVINCIES, ADMINSTRATIVE_REGENCY } from '@kampus-gratis/utils';

export const getProvinceRequest = async (): Promise<TProvince> => {
    const { data } = await api.get(ADMINSTRATIVE_PROVINCIES);
    return data;
};

export const getRegencyRequest = async (id: string): Promise<TProvince> => {
    const { data } = await api.get(`${ADMINSTRATIVE_REGENCY}?regencies=${id}`);
    return data;
}