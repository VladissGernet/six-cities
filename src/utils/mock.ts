import { datatype, lorem, helpers, image, name, date } from 'faker';

import type { Offer, CityName, OfferType, Offers } from '../types/offers';
import { CITY_NAMES, OFFER_TYPES } from '../const';
import type { Comments, UserComment } from '../types/user-data';
import type { SelectedOffer } from '../types/selected-offer';
import type { RatingValue } from '../types/general';

const CITY_LOCATIONS = {
  Paris: {
    latitude: 48.8566,
    longitude: 2.3522,
    zoom: 8,
  },
  Cologne: {
    latitude: 50.9375,
    longitude: 6.9603,
    zoom: 8,
  },
  Brussels: {
    latitude: 50.8503,
    longitude: 4.3517,
    zoom: 8,
  },
  Amsterdam: {
    latitude: 52.3676,
    longitude: 4.9041,
    zoom: 8,
  },
  Hamburg: {
    latitude: 53.5511,
    longitude: 9.9937,
    zoom: 8,
  },
  Dusseldorf: {
    latitude: 51.2277,
    longitude: 6.7735,
    zoom: 8,
  },
};

const GOODS = [
  'Heating',
  'Kitchen',
  'Cable TV',
  'Washing machine',
  'Coffee machine',
  'Dishwasher',
  'Fridge',
  'Wi-Fi',
];

const makeFakeCity = (): CityName => helpers.randomize([...CITY_NAMES]);

const makeFakeOffer = (): Offer => {
  const cityName = makeFakeCity();
  const cityLocation = CITY_LOCATIONS[cityName];
  const offerType: OfferType = helpers.randomize([...OFFER_TYPES]);
  const rating = datatype.number({ min: 1, max: 5 }) as RatingValue;

  return {
    id: datatype.uuid(),
    title: lorem.sentence(),
    type: offerType,
    price: datatype.number({ min: 50, max: 1000 }),
    city: {
      name: cityName,
      location: cityLocation,
    },
    location: cityLocation,
    isFavorite: datatype.boolean(),
    isPremium: datatype.boolean(),
    rating: rating,
    previewImage: image.imageUrl(),
  };
};

const makeFakeOffers = (count: number): Offers =>
  Array.from({ length: count }, () => makeFakeOffer());

const makeFakeSelectedOffer = (): SelectedOffer => {
  const cityName = makeFakeCity();
  const cityLocation = CITY_LOCATIONS[cityName];
  const offerType: OfferType = helpers.randomize([...OFFER_TYPES]);
  const rating = datatype.number({ min: 1, max: 5 }) as RatingValue;

  return {
    id: datatype.uuid(),
    title: lorem.sentence(),
    type: offerType,
    price: datatype.number({ min: 50, max: 1000 }),
    city: {
      name: cityName,
      location: cityLocation,
    },
    location: cityLocation,
    isFavorite: datatype.boolean(),
    isPremium: datatype.boolean(),
    rating: rating,
    description: lorem.sentences(3),
    bedrooms: datatype.number({ min: 1, max: 5 }),
    goods: helpers.shuffle([...GOODS]).slice(0, 4),
    host: {
      name: name.findName(),
      avatarUrl: image.avatar(),
      isPro: datatype.boolean(),
    },
    images: Array(5)
      .fill(null)
      .map(() => image.imageUrl()),
    maxAdults: datatype.number({ min: 1, max: 10 }),
  };
};

const makeFakeComment = (): UserComment => {
  const rating = datatype.number({ min: 1, max: 5 }) as RatingValue;

  return {
    id: datatype.uuid(),
    date: date.recent().toISOString(),
    user: {
      name: name.findName(),
      avatarUrl: image.avatar(),
      isPro: datatype.boolean(),
    },
    comment: lorem.sentences(3),
    rating: rating,
  };
};

const makeFakeComments = (count: number): Comments =>
  Array.from({ length: count }, () => makeFakeComment());

export {
  makeFakeOffer,
  makeFakeSelectedOffer,
  makeFakeComment,
  makeFakeOffers,
  makeFakeComments,
  makeFakeCity,
};
