import { datatype } from 'faker';
import { NameSpace } from '../../const';

// Selectors.
import {
  getActiveMapMarkerId,
  getCity,
  getFavoriteOffers,
  getGroupedOffers,
  getIsOffersDataLoading,
  getOffers,
  getOffersErrorMessage,
} from './offers.selectors';

// Utils.
import { makeFakeCity, makeFakeOffers } from '../../utils/mock-creators';
import { filterFavoriteOffers, groupOffers } from '../../utils/offers';

import type { State } from '../../types/state';

const COUNT_OF_FAKE_OFFERS = 3;

describe('Offers selectors', () => {
  const fakeOffers = makeFakeOffers(COUNT_OF_FAKE_OFFERS);
  const fakeGroupedOffers = groupOffers(fakeOffers);
  const fakeFavoriteOffers = filterFavoriteOffers(fakeOffers);

  const state: Pick<State, NameSpace.Offers> = {
    [NameSpace.Offers]: {
      city: makeFakeCity(),
      activeMapMarkerId: datatype.uuid(),

      isOffersDataLoading: datatype.boolean(),
      offersErrorMessage: null,
      offers: fakeOffers,
      favoriteOffers: fakeFavoriteOffers,
      groupedOffers: fakeGroupedOffers,
      selectedOfferCityRequestId: null,
    },
  };

  // getActiveMapMarkerId.
  it('should return active map marker id', () => {
    const { activeMapMarkerId } = state[NameSpace.Offers];
    const result = getActiveMapMarkerId(state);
    expect(result).toBe(activeMapMarkerId);
  });

  // getCity.
  it('should return selected city', () => {
    const { city } = state[NameSpace.Offers];
    const result = getCity(state);
    expect(result).toBe(city);
  });

  // getOffers.
  it('should return offers', () => {
    const { offers } = state[NameSpace.Offers];
    const result = getOffers(state);
    expect(result).toEqual(offers);
  });

  // getGroupedOffers.
  it('should return grouped offers', () => {
    const { groupedOffers } = state[NameSpace.Offers];
    const result = getGroupedOffers(state);
    expect(result).toEqual(groupedOffers);
  });

  // getFavoriteOffers.
  it('should return favorite offers', () => {
    const { favoriteOffers } = state[NameSpace.Offers];
    const result = getFavoriteOffers(state);
    expect(result).toEqual(favoriteOffers);
  });

  // getIsOffersDataLoading.
  it('should return offers data loading status', () => {
    const { isOffersDataLoading } = state[NameSpace.Offers];
    const result = getIsOffersDataLoading(state);
    expect(result).toBe(isOffersDataLoading);
  });

  // getOffersErrorMessage.
  it('should return null in error message', () => {
    const { offersErrorMessage } = state[NameSpace.Offers];
    const result = getOffersErrorMessage(state);
    expect(result).toBe(offersErrorMessage);
  });
});
