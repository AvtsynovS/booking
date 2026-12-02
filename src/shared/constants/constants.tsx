export const spaces = {
  xxs: '4px',
  xs: '8px',
  s: '12px',
  m: '16px',
  l: '20px',
  xl: '25px',
  xxl: '50px',
};

export const MEDIA = {
  mobileS: `(max-width: 374px)`, // < 375px
  mobileM: `(min-width: 375px) and (max-width: 424px)`, // 375px - 424px
  mobileL: `(min-width: 425px) and (max-width: 767px)`, // 425px - 767px
  tablet: `(min-width: 768px) and (max-width: 1023px)`, // 768px - 1023px
  laptopM: `(min-width: 1024px) and (max-width: 1439px)`, // 1024px - 1439px
  laptopL: `(min-width: 1440px) and (max-width: 2559px)`, // 1440px - 2559px
  desktop: `(min-width: 2560px)`, // >= 2560px
};

export const REGEXP = {
  phone: /^(?:\+7|7|8)\s?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/,
  link: /(https?:\/\/[^\s]+)/g,
};
