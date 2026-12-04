import { Input } from '@common/ui-kit';

import styles from './Search.module.scss';

import type { SearchProps } from '@common/types';

const { Search: SearchKit } = Input;

export const Search = (props: SearchProps) => {
  return <SearchKit {...props} className={styles.search} />;
};
