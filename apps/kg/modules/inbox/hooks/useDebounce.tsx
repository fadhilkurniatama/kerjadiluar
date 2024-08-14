import { useCallback, useEffect, useRef } from 'react';

const  useDebounce = <T extends (...args: any[]) => void>(callback: T, delay: number) => {
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  return useCallback(
    (...args: Parameters<T>) => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      debounceRef.current = setTimeout(() => {
        callback(...args);
      }, delay);
    },
    [callback, delay]
  )
}

export default useDebounce;