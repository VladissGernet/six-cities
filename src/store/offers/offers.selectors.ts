import { NameSpace } from '../../const';

// Types.
import type { State } from '../../types/state';
import type { OfferId } from '../../types/offers';

const getActiveMapMarkerId = (state: State) =>
  state[NameSpace.Offers].activeMapMarkerId;
const getCity = (state: State) => state[NameSpace.Offers].city;
const getIsFavoriteOffer = (offerId: OfferId) => (state: State) => {
  const { offers } = state[NameSpace.Offers];
  const isFavorite = offers.find(({ id }) => id === offerId)?.isFavorite;
  return isFavorite || false;
};

const getOffers = (state: State) => state[NameSpace.Offers].offers;
const getFavoriteOffers = (state: State) =>
  state[NameSpace.Offers].favoriteOffers;
const getGroupedOffers = (state: State) =>
  state[NameSpace.Offers].groupedOffers;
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
  getIsOffersDataLoading,
  getOffersErrorMessage,
  getFavoriteOffers,
};
