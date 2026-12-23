import { CITY_NAMES, INITIAL_STATE_CITY } from '../../const';
import { changeCity, offers, setActiveMapMaker } from './offers.slice';

import type { OfferId, OffersStateType } from '../../types/offers';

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

  // TODO, закончить другие actions без ассинхронности.
  // Видео на 14: 40
  // https://up.htmlacademy.ru/profession/react-lite/4/lite-javascript-3/4/module/9/item/18
});
