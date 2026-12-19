import { NameSpace } from '../../const';
import {
  getActiveMapMarkerId,
  getCity,
  getIsOffersDataLoading,
  getOffersErrorMessage,
} from './offers.selectors';
import { makeFakeOffers } from '../../utils/mock';

import type { State } from '../../types/state';

const COUNT_OF_FAKE_OFFERS = 10;

describe('Offers selectors', () => {
  const state: Pick<State, NameSpace.Offers> = {
    [NameSpace.Offers]: {
      city: 'Paris',
      activeMapMarkerId: '6af6f711-c28d-4121-82cd-e0b462a27f00',

      isOffersDataLoading: false,
      offersErrorMessage: null,
      offers: makeFakeOffers(COUNT_OF_FAKE_OFFERS),
      favoriteOffers: [],
      groupedOffers: {},
      selectedOfferCityRequestId: null,
    },
  };

  it('should return selected city', () => {
    const { city } = state[NameSpace.Offers];
    const result = getCity(state);
    expect(result).toBe(city);
  });

  it('should return active map marker id', () => {
    const { activeMapMarkerId } = state[NameSpace.Offers];
    const result = getActiveMapMarkerId(state);
    expect(result).toBe(activeMapMarkerId);
  });

  it('should return offers data loading status', () => {
    const { isOffersDataLoading } = state[NameSpace.Offers];
    const result = getIsOffersDataLoading(state);
    expect(result).toBe(isOffersDataLoading);
  });

  it('should return null in error message', () => {
    const { offersErrorMessage } = state[NameSpace.Offers];
    const result = getOffersErrorMessage(state);
    expect(result).toBe(offersErrorMessage);
  });
});
