import { useCallback, useEffect, useState } from 'react';

export const usePrintAll = (onBeforePrint: () => void) => {
  const [isPrinting, setPrinting] = useState(false);

  useEffect(() => {
    const restore = () => setPrinting(false);
    window.addEventListener('afterprint', restore);
    return () => window.removeEventListener('afterprint', restore);
  }, []);

  const print = useCallback(() => {
    onBeforePrint();
    setPrinting(true);
    // Leaves React the time to lay out every risk before the print dialog opens.
    setTimeout(() => window.print(), 800);
  }, [onBeforePrint]);

  return { isPrinting, print };
};
