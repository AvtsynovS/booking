import '@tanstack/react-query';

declare module '@tanstack/react-query' {
  interface Register {
    mutationMeta: {
      error?: {
        description?: string;
        title?: string;
      };
      success?: {
        description: string;
        title: string;
      };
    };

    queryMeta: {
      error?: {
        description?: string;
        title?: string;
      };
      success?: {
        description: string;
        title: string;
      };
    };
  }
}
