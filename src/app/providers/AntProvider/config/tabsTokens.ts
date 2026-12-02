export const getTabsTokens = (cssVar: (name: string) => string) => ({
  horizontalMargin: '0',
  horizontalItemGutter: 12,
  horizontalItemPadding: '4px 0',
  itemColor: cssVar('--color-tabs-text'),
  itemHoverColor: cssVar('--color-tabs-text-hover'),
  itemActiveColor: cssVar('--color-tabs-text-active'),
  itemSelectedColor: cssVar('--color-tabs-text-selected'),
  inkBarColor: cssVar('--color-tabs-text-selected'),
});
