import { useState, useEffect } from 'react';
import { DUMMY_PEMBIAYAAN } from './constant';
import type { PembiayaanScheme } from './type';

export const usePembiayaan = () => {
    const [schemes, setSchemes] = useState<PembiayaanScheme[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate API call
        setTimeout(() => {
            setSchemes(DUMMY_PEMBIAYAAN);
            setLoading(false);
        }, 500);
    }, []);

    return { schemes, loading };
};
