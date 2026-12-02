export const isDev = import.meta.env.DEV;

const baseUrl = isDev ? import.meta.env.VITE_API_URL : window.location.origin;

export const urls = {
  base: baseUrl,
  api: `${baseUrl}/api`,
};
