import { NameSpace } from '../../const';

// Types.
import type { State } from '../../types/state';
import type { OfferId } from '../../types/offers';

const getActiveMapMarkerId = (
  state: Pick<State, NameSpace.Offers>,
): OfferId | null => state[NameSpace.Offers].activeMapMarkerId;

const getCity = (state: Pick<State, NameSpace.Offers>) =>
  state[NameSpace.Offers].city;
const getIsFavoriteOffer =
  (offerId: OfferId) => (state: Pick<State, NameSpace.Offers>) => {
    const { offers } = state[NameSpace.Offers];
    const isFavorite = offers.find(({ id }) => id === offerId)?.isFavorite;
    return isFavorite || false;
  };

const getOffers = (state: Pick<State, NameSpace.Offers>) =>
  state[NameSpace.Offers].offers;
const getFavoriteOffers = (state: Pick<State, NameSpace.Offers>) =>
  state[NameSpace.Offers].favoriteOffers;
const getGroupedOffers = (state: Pick<State, NameSpace.Offers>) =>
  state[NameSpace.Offers].groupedOffers;

const getIsOffersDataLoading = (state: Pick<State, NameSpace.Offers>) =>
  state[NameSpace.Offers].isOffersDataLoading;
const getOffersErrorMessage = (state: Pick<State, NameSpace.Offers>) =>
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
