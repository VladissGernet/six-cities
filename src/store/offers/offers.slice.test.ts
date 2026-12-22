import { CITY_NAMES, INITIAL_STATE_CITY } from '../../const';
import { changeCity, offers } from './offers.slice';
import type { OffersStateType } from '../../types/offers';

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
    const expectedState = { ...initialState, city: CITY_NAMES[3] };

    const result = offers.reducer(initialState, changeCity(CITY_NAMES[3]));

    expect(result).toEqual(expectedState);
  });

  // TODO, закончить другие actions без ассинхронности.
  // Видео на 14: 40
  // https://up.htmlacademy.ru/profession/react-lite/4/lite-javascript-3/4/module/9/item/18
});
