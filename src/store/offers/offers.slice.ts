import { createSlice } from '@reduxjs/toolkit';

import { INITIAL_STATE_CITY, NameSpace } from '../../const';
import { fetchSelectedOfferAction, fetchOffersAction } from '../api-actions';

// Utils.
import { filterFavoriteOffers, groupOffers } from '../../utils/offers';

// Types.
import type { PayloadAction } from '@reduxjs/toolkit';
import type {
  CityName,
  FavoriteOffer,
  Offer,
  OfferId,
  OffersStateType,
} from '../../types/offers';
import type { ActiveMapMarkerId } from '../../types/general';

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
      const offer = state.offers.find(({ id }) => id === offerId) as Offer;
      offer.isFavorite = true;
      state.favoriteOffers.push(offer as FavoriteOffer);
      state.groupedOffers = groupOffers(state.offers);
    },
    decreaseFavorites: (
      state,
      { payload: offerId }: PayloadAction<OfferId>,
    ) => {
      const offer = state.offers.find(({ id }) => id === offerId) as Offer;
      offer.isFavorite = false;
      state.favoriteOffers = state.favoriteOffers.filter(
        ({ id }) => id !== offerId,
      );
      state.groupedOffers = groupOffers(state.offers);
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
        state.favoriteOffers = filterFavoriteOffers(payload);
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
