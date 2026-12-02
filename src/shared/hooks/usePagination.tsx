import { useState } from 'react';

export const usePagination = () => {
  const [pagination, setPagination] = useState({
    currentPage: 1,
    countRows: 20,
  });

  const resetPagination = () => {
    setPagination(() => ({
      currentPage: 1,
      countRows: 20,
    }));
  };

  const changePagination = (page: number, newCountRows: number) => {
    setPagination(() => ({
      currentPage: page,
      countRows: newCountRows,
    }));
  };

  return {
    pagination,
    resetPagination,
    changePagination,
  };
};
