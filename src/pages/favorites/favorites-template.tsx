// General.
import cn from 'classnames';
import { Helmet } from 'react-helmet-async';
import { useAppSelector } from '../../hooks/redux';

import Container from '../../components/container/container';

import type { PropsWithChildren } from 'react';

import { getFavoriteOffers } from '../../store/offers/offers.selectors';

// Styles.
import styles from './favorites.module.css';

export default function FavoritesTemplate({
  children,
}: PropsWithChildren): JSX.Element {
  const isFavorites = Boolean(useAppSelector(getFavoriteOffers).length);

  const mainContainerClassName = cn(
    'page__favorites-container',
    // Исправление sticky-footer.
    isFavorites && styles['page__favorites-container'],
    'container',
  );
  const favoritesClassName = cn(
    'favorites',
    !isFavorites && 'favorites--empty',

    // Исправление sticky-footer.
    isFavorites && styles['favorites'],
  );

  return (
    <>
      <Helmet>
        <title>Favorites</title>
      </Helmet>
      <Container className={mainContainerClassName}>
        <section className={favoritesClassName}>{children}</section>
      </Container>
    </>
  );
}
