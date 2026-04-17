import { useEffect, useState } from 'react';

function getCaseColumns(width: number) {
  if (width >= 1280) {
    return 3;
  }

  if (width >= 768) {
    return 2;
  }

  return 1;
}

export function useResponsiveCaseColumns() {
  const [columns, setColumns] = useState(() => getCaseColumns(window.innerWidth));

  useEffect(() => {
    const updateColumns = () => {
      setColumns(getCaseColumns(window.innerWidth));
    };

    window.addEventListener('resize', updateColumns);
    return () => window.removeEventListener('resize', updateColumns);
  }, []);

  return columns;
}
