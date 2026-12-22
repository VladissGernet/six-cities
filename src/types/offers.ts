import type { LayerGroup, Map } from 'leaflet';
import { CITY_NAMES, OFFER_TYPES } from '../const';
import type { ActiveMapMarkerId } from './general';
import type { ErrorMessage } from './state';

/**
 * Зависит от константы { OFFER_TYPES } from '../const';
 */
type OfferType = (typeof OFFER_TYPES)[number];

type RatingValue = number;

type OfferLocation = {
  latitude: number;
  longitude: number;
  zoom: number;
};

/**
 * Зависит от константы { CITY_NAMES } from '../const';
 */
type CityName = (typeof CITY_NAMES)[number];

type City = {
  name: CityName;
  location: OfferLocation;
};

type OfferId = string;

type OfferStatusCode = number;

type GroupedOffers = Partial<Record<CityName, Offers>>;

type Offer = {
  id: OfferId;
  title: string;
  type: OfferType;
  price: number;
  city: City;
  location: OfferLocation;
  isFavorite: boolean;
  isPremium: boolean;
  rating: RatingValue;
  previewImage: string;
};

type Offers = Offer[];

type FavoriteOffer = Omit<Offer, 'isFavorite'> & {
  isFavorite: true;
};

type FavoriteOffers = FavoriteOffer[];

type OffersStateType = {
  city: CityName;
  activeMapMarkerId: ActiveMapMarkerId;

  isOffersDataLoading: boolean;
  offersErrorMessage: ErrorMessage;
  offers: Offers;
  favoriteOffers: FavoriteOffers;
  groupedOffers: GroupedOffers;

  selectedOfferCityRequestId: OfferId | null;
};

type GroupedOffersByCity = {
  city: CityName;
  offerPlacesByCity: Offers;
};

type MapWithLayer = {
  map: Map | null;
  mapLayerGroup: LayerGroup | null;
};

type DispatchFavoriteData = {
  offerStatusCode: OfferStatusCode;
  offerId: OfferId;
};

export type {
  OfferType,
  OfferLocation,
  OfferId,
  GroupedOffers,
  Offer,
  Offers,
  OffersStateType,
  GroupedOffersByCity,
  CityName,
  MapWithLayer,
  DispatchFavoriteData,
  FavoriteOffers,
  FavoriteOffer,
  RatingValue,
};
