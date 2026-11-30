import { createSlice, current } from '@reduxjs/toolkit';

import { NameSpace } from '../../const';
import { fetchSelectedOfferAction, fetchOffersAction } from '../api-actions';

// Utils.
import { filterFavoriteOffers, groupOffers } from '../../utils/offers';
import { filterByProperty } from '../../utils/utils';

// Types.
import type { PayloadAction } from '@reduxjs/toolkit';
import type {
  CityName,
  Offer,
  OfferId,
  Offers,
  OffersStateType,
} from '../../types/offers';
import type { ActiveMapMarkerId } from '../../types/general';

const INITIAL_STATE_CITY = 'Paris';

const initialState: OffersStateType = {
  city: INITIAL_STATE_CITY,
  activeMapMarkerId: null,

  isOffersDataLoading: false,
  offersErrorMessage: null,
  offers: [],
  groupedOffers: {},
  groupedFavoriteOffers: {},
  totalFavorites: 0,
  /* TODO, остановился здесь на добавлении:
    2. Рефакторинге groupedFavoriteOffers, чтобы
  state.groupedFavoriteOffers = filterFavoriteOffers(state.groupedOffers);
  выполнялся только при открытии странички Favorites.

*/
  selectedOfferCityRequestId: null,
};

const offers = createSlice({
  name: NameSpace.Offers,
  initialState,
  reducers: {
    changeCity: (state, { payload }: PayloadAction<CityName>) => {
      state.city = payload;
    },
    setActiveMapMaker: (
      state,
      { payload }: PayloadAction<ActiveMapMarkerId>,
    ) => {
      state.activeMapMarkerId = payload;
    },
    increaseFavorites: (
      state,
      { payload: offerId }: PayloadAction<OfferId>,
    ) => {
      const { city: currentCity, groupedFavoriteOffers, groupedOffers } = state;
      state.totalFavorites = state.totalFavorites + 1;

      // Берем offer из данных. "as Offer" так как без offer не было
      // рендера самого offer на странице. Ошибка невозможна.
      const offer = (groupedOffers[currentCity] as Offers).find(
        ({ id }) => id === offerId,
      ) as Offer;
      offer.isFavorite = true;

      // const favoriteGroup = groupedFavoriteOffers.find(
      //   ({ city }) => currentCity === city,
      // );
      // console.log(current(favoriteGroup));

      // if (favoriteGroup) {

      // }

      // const groupedOffers = state.groupedOffers[currentCity];

      // if (favoriteGroup) {
      //   favoriteGroup.offerPlacesByCity.push(offer);
      // } else {
      //   offer.isFavorite = true;
      //   state.groupedFavoriteOffers.push({
      //     city: currentCity,
      //     offerPlacesByCity: offer,
      //   });
      // }
    },
    decreaseFavorites: (state, { payload }: PayloadAction<OfferId>) => {
      state.totalFavorites = state.totalFavorites - 1;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchOffersAction.pending, (state) => {
        state.isOffersDataLoading = true;
        state.offersErrorMessage = null;
      })
      .addCase(fetchOffersAction.fulfilled, (state, { payload }) => {
        state.isOffersDataLoading = false;
        state.offers = payload;
        state.groupedOffers = groupOffers(payload);
        state.groupedFavoriteOffers = filterFavoriteOffers(state.groupedOffers);
        state.totalFavorites = filterByProperty(
          state.offers,
          'isFavorite',
          true,
        ).length;
      })
      .addCase(fetchOffersAction.rejected, (state, { error }) => {
        state.isOffersDataLoading = false;
        state.offersErrorMessage = error.message || 'Failed to load offers.';
      })

      // Update city from SelectedOffer.
      // Необходимо на случай перезагрузки страницы офера для обновления города,
      // который ставится по INITIAL_STATE_CITY.
      .addCase(fetchSelectedOfferAction.pending, (state, { meta }) => {
        state.selectedOfferCityRequestId = meta.requestId;
      })
      .addCase(
        fetchSelectedOfferAction.fulfilled,
        (state, { payload, meta }) => {
          if (state.selectedOfferCityRequestId !== meta.requestId) {
            return;
          }

          state.selectedOfferCityRequestId = null;
          state.city = payload.city.name;
        },
      )
      .addCase(fetchSelectedOfferAction.rejected, (state, { meta }) => {
        if (state.selectedOfferCityRequestId !== meta.requestId) {
          return;
        }

        state.selectedOfferCityRequestId = null;
      });
  },
});

const { changeCity, setActiveMapMaker, increaseFavorites, decreaseFavorites } =
  offers.actions;

export {
  offers,
  changeCity,
  increaseFavorites,
  decreaseFavorites,
  setActiveMapMaker,
};
