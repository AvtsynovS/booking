import { theme as antdTheme } from 'antd';

import { SupportedTheme } from '@common/theme';

import { getAvatarTokens } from './config/avatarTokens';
import { getTabsTokens } from './config/tabsTokens';

import type { SupportedThemeType } from '@common/theme';
import type { ThemeConfig } from 'antd';

// Конфигурация для antd tokens
export const createAntdTheme = (theme: SupportedThemeType): ThemeConfig => {
  const styles = getComputedStyle(document.documentElement);

  const cssVar = (name: string) => styles.getPropertyValue(name).trim();
  const cssNumber = (name: string) => parseFloat(cssVar(name));

  return {
    algorithm:
      theme === SupportedTheme.DARK
        ? antdTheme.darkAlgorithm
        : antdTheme.defaultAlgorithm,
    token: {
      fontSize: 16,

      // Радиусы из CSS-переменных (единый источник с SCSS)
      borderRadiusXS: cssNumber('--radius-xs'), // 2
      borderRadiusSM: cssNumber('--radius-sm'), // 6
      borderRadius: cssNumber('--radius'), // 8 (кнопки, инпуты, селекты)
      borderRadiusLG: cssNumber('--radius-lg'), // 10 (карточки, модалки, поповеры)
      borderRadiusOuter: cssNumber('--radius-sm'), // 6 (выпадающие списки)

      // Семантические токены

      // Главный акцентный цвет (Primary)
      colorPrimary: cssVar('--color-text-primary'),
      colorPrimaryHover: cssVar('--color-bg-primary-hover'),
      colorPrimaryActive: cssVar('--color-bg-primary-active'),
      colorPrimaryBg: cssVar('--color-bg-primary-subtle'),
      colorPrimaryBgHover: cssVar('--color-bg-primary-subtle-hover'),
      colorPrimaryBorder: cssVar('--color-border-primary'),
      colorPrimaryBorderHover: cssVar('--color-border-primary-hover'),
      colorPrimaryText: cssVar('--color-text-primary'),
      colorPrimaryTextHover: cssVar('--color-text-primary-hover'),
      colorPrimaryTextActive: cssVar('--color-text-primary-active'),

      // Поверхности и фоны
      colorBgBase: cssVar('--color-surface-default'),
      colorBgContainer: cssVar('--color-bg-container'), // карточки, инпуты, модалки
      colorBgElevated: cssVar('--color-bg-elevated'), // дропдауны, тултипы, поповеры
      colorBgLayout: cssVar('--color-bg-layout'), // общий фон страницы (Layout)
      colorFillSecondary: cssVar('--color-surface-secondary'),
      colorFillTertiary: cssVar('--color-surface-tertiary'),

      // Ссылки
      colorLink: cssVar('--color-text-link'),
      colorLinkHover: cssVar('--color-text-link-hover'),
      colorLinkActive: cssVar('--color-text-link-active'),

      // Текст
      colorText: cssVar('--color-text'),
      colorTextHeading: cssVar('--color-text-heading'),
      colorTextSecondary: cssVar('--color-text-secondary'),
      colorTextTertiary: cssVar('--color-text-tertiary'),
      colorTextDescription: cssVar('--color-text-description'),
      colorTextPlaceholder: cssVar('--color-text-placeholder'),
      colorTextDisabled: cssVar('--color-text-disabled'),

      // Интерактивные элементы списков (Select, Menu, Dropdown)
      controlItemBgHover: cssVar('--color-item-bg-hover'),
      controlItemBgActive: cssVar('--color-item-bg-active'),
      controlItemBgActiveHover: cssVar('--color-item-bg-active-hover'),

      // Состояние Disabled и границы
      colorBgContainerDisabled: cssVar('--color-bg-disabled'),
      colorBorder: cssVar('--color-border-base'), // или ваша базовая граница
      controlOutline: cssVar('--color-border-focus'), // обводка при фокусе (Tab)

      // Статусы (передаем полные триады: текст, фон, рамка)
      colorSuccess: cssVar('--color-success-text'),
      colorSuccessBg: cssVar('--color-success-bg'),
      colorSuccessBorder: cssVar('--color-border-success'),

      colorWarning: cssVar('--color-warning-text'),
      colorWarningBg: cssVar('--color-warning-bg'),
      colorWarningBorder: cssVar('--color-border-warning'),

      colorError: cssVar('--color-error-text'),
      colorErrorBg: cssVar('--color-error-bg'),
      colorErrorBorder: cssVar('--color-border-error'),

      // Оверлеи (затемнение модалок)
      colorBgMask: cssVar('--color-overlay-extra'),

      // Цвет рамок карточек и Divider
      colorBorderSecondary: cssVar('--color-border-secondary'),
    },
    // Компонентные токены, разрешены семантические
    components: {
      Avatar: getAvatarTokens(),
      Button: {
        colorPrimary: cssVar('--color-button-bg-primary'),
        colorPrimaryHover: cssVar('--color-button-bg-primary-hover'),
        colorPrimaryActive: cssVar('--color-button-bg-primary-active'),
        primaryColor: cssVar('--color-button-text-on-primary'), // цвет текста на primary-кнопке
        textTextColor: cssVar('--color-text'),
        textTextHoverColor: cssVar('--color-text-primary-hover'),
        textTextActiveColor: cssVar('--color-text-primary-active'),
      },

      Table: {
        rowSelectedBg: cssVar('--color-bg-primary-subtle'),
        rowSelectedHoverBg: cssVar('--color-bg-primary-subtle-hover'),
      },
      Tabs: getTabsTokens(cssVar),
      Typography: {
        titleMarginBottom: '0.2em',
      },
    },
  };
};
