import { CITY_NAMES, INITIAL_STATE_CITY } from '../../const';
import {
  changeCity,
  increaseFavorites,
  offers,
  setActiveMapMaker,
} from './offers.slice';

import type { OffersStateType } from '../../types/offers';
import { MOCK_OFFERS } from '../../utils/mock';
import { groupOffers } from '../../utils/offers';

describe('Offers slice', () => {
  const initialState: OffersStateType = {
    city: INITIAL_STATE_CITY,
    activeMapMarkerId: null,

    isOffersDataLoading: false,
    offersErrorMessage: null,
    offers: [],
    favoriteOffers: [],
    groupedOffers: {},
    selectedOfferCityRequestId: null,
  };

  it('should return initial state with empty action', () => {
    const emptyAction = {
      type: '',
    };
    const result = offers.reducer(initialState, emptyAction);
    expect(result).toEqual(initialState);
  });

  it('should return initial state with empty action and undefined state', () => {
    const emptyAction = {
      type: '',
    };
    const result = offers.reducer(undefined, emptyAction);
    expect(result).toEqual(initialState);
  });

  it('should change city with changeCity action', () => {
    const testCityName = CITY_NAMES[3];
    const expectedState = { ...initialState, city: testCityName };
    const result = offers.reducer(initialState, changeCity(testCityName));
    expect(result).toEqual(expectedState);
  });

  it('should change active map maker', () => {
    const testMapMarkerId = '123';
    const expectedState = {
      ...initialState,
      activeMapMarkerId: testMapMarkerId,
    };
    const result = offers.reducer(
      initialState,
      setActiveMapMaker(testMapMarkerId),
    );
    expect(result).toEqual(expectedState);
  });

  it('should increase favorites', () => {
    const someMockOffers = [MOCK_OFFERS[0], MOCK_OFFERS[1], MOCK_OFFERS[2]];
    const expectedFavoriteOffer = { ...someMockOffers[0], isFavorite: true };
    const favoriteOfferId = expectedFavoriteOffer.id;

    const testState = {
      ...initialState,
      offers: someMockOffers,
      groupedOffers: groupOffers(someMockOffers),
    };

    // TODO, дописать тест с учетом поправки groupedOffers.

    const expectedState = {
      ...testState,
      offers: [expectedFavoriteOffer, MOCK_OFFERS[1], MOCK_OFFERS[2]],
      favoriteOffers: [expectedFavoriteOffer],
    };

    const result = offers.reducer(
      testState,
      increaseFavorites(favoriteOfferId),
    );

    expect(result).toEqual(expectedState);
  });

  // TODO, закончить другие actions без ассинхронности.
  // Видео на 14: 40
  // https://up.htmlacademy.ru/profession/react-lite/4/lite-javascript-3/4/module/9/item/18
});
