import { CITY_NAMES, INITIAL_STATE_CITY } from '../../const';
import {
  changeCity,
  decreaseFavorites,
  increaseFavorites,
  offers,
  setActiveMapMaker,
} from './offers.slice';

import type { FavoriteOffer, OffersStateType } from '../../types/offers';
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
    expect(result.city).toBe(expectedState.city);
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
    expect(result.activeMapMarkerId).toBe(expectedState.activeMapMarkerId);
  });

  it('should increase favorites', () => {
    const selectedToTestOffer = MOCK_OFFERS[0];
    const someMockOffers = [
      selectedToTestOffer,
      MOCK_OFFERS[1],
      MOCK_OFFERS[2],
    ];
    const expectedFavoriteOffer = { ...selectedToTestOffer, isFavorite: true };
    const expectedOffers = [
      expectedFavoriteOffer,
      MOCK_OFFERS[1],
      MOCK_OFFERS[2],
    ];

    const testState = {
      ...initialState,
      offers: someMockOffers,
      groupedOffers: groupOffers(someMockOffers),
    };

    const expectedState = {
      ...testState,
      offers: expectedOffers,
      groupedOffers: groupOffers(expectedOffers),
      favoriteOffers: [expectedFavoriteOffer],
    };

    const result = offers.reducer(
      testState,
      increaseFavorites(selectedToTestOffer.id),
    );

    expect(result).toEqual(expectedState);
  });
  it('should decrease favorites', () => {
    const selectedToTestOffer = MOCK_OFFERS[0];
    const selectedOfferAsFavorite = {
      ...selectedToTestOffer,
      isFavorite: true,
    } as FavoriteOffer;

    const someMockOffers = [
      selectedOfferAsFavorite,
      MOCK_OFFERS[1],
      MOCK_OFFERS[2],
    ];
    const expectedMockOffers = [
      selectedToTestOffer,
      MOCK_OFFERS[1],
      MOCK_OFFERS[2],
    ];

    const testState = {
      ...initialState,
      offers: someMockOffers,
      groupedOffers: groupOffers(someMockOffers),
      favoriteOffers: [selectedOfferAsFavorite],
    };

    const expectedState = {
      ...initialState,
      offers: expectedMockOffers,
      groupedOffers: groupOffers(expectedMockOffers),
      favoriteOffers: [],
    };

    const result = offers.reducer(
      testState,
      decreaseFavorites(selectedToTestOffer.id),
    );

    expect(result).toEqual(expectedState);
  });

  // TODO, закончить другие actions без ассинхронности.
  // Видео на 14: 40
  // https://up.htmlacademy.ru/profession/react-lite/4/lite-javascript-3/4/module/9/item/18
});
