import { NameSpace } from '../../const';

// Types.
import type { State } from '../../types/state';
import type { OfferId } from '../../types/offers';

const getActiveMapMarkerId = (state: State) =>
  state[NameSpace.Offers].activeMapMarkerId;
const getCity = (state: State) => state[NameSpace.Offers].city;
const getTotalFavorites = (state: State) =>
  state[NameSpace.Offers].totalFavorites;
const getIsFavoriteOffer = (offerId: OfferId) => (state: State) => {
  const { offers } = state[NameSpace.Offers];
  const isFavorite = offers.find(({ id }) => id === offerId)?.isFavorite;
  return isFavorite || false;
};

const getOffers = (state: State) => state[NameSpace.Offers].offers;
const getGroupedOffers = (state: State) =>
  state[NameSpace.Offers].groupedOffers;
const getGroupedFavoriteOffers = (state: State) =>
  state[NameSpace.Offers].groupedFavoriteOffers;
const getIsOffersDataLoading = (state: State) =>
  state[NameSpace.Offers].isOffersDataLoading;
const getOffersErrorMessage = (state: State) =>
  state[NameSpace.Offers].offersErrorMessage;

export {
  getCity,
  getIsFavoriteOffer,
  getActiveMapMarkerId,
  getGroupedOffers,
  getOffers,
  getGroupedFavoriteOffers,
  getIsOffersDataLoading,
  getOffersErrorMessage,
  getTotalFavorites,
};
