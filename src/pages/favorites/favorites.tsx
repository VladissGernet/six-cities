// Components.
import FavoritesTemplate from './favorites-template';
import FavoritesFilledList from './favorites-filled-list';
import FavoritesEmptyList from './favorites-empty-list';

// Selectors.
import { useAppSelector } from '../../hooks/redux';
import {
  getOffersErrorMessage,
  getFavoriteOffers,
} from '../../store/offers/offers.selectors';

export default function Favorites(): JSX.Element {
  const offersErrorMessage = useAppSelector(getOffersErrorMessage);
  const isFavorites = Boolean(useAppSelector(getFavoriteOffers).length);

  if (offersErrorMessage) {
    return (
      <FavoritesTemplate>
        <h1>{offersErrorMessage}</h1>
      </FavoritesTemplate>
    );
  }

  return (
    <FavoritesTemplate>
      {isFavorites ? <FavoritesFilledList /> : <FavoritesEmptyList />}
    </FavoritesTemplate>
  );
}
