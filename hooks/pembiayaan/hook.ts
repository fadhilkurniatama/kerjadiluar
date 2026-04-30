import { useQuery } from '@tanstack/react-query';
import { fetchPembiayaanSchemes } from './api';
import type { PembiayaanScheme } from './type';

export const usePembiayaan = () => {
    const { data, isLoading } = useQuery<PembiayaanScheme[]>({
        queryKey: ['pembiayaan-schemes'],
        queryFn: fetchPembiayaanSchemes,
    });

    return { schemes: data ?? [], loading: isLoading };
};
