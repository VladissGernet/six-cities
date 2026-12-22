import { datatype, lorem, helpers, image, name, date, internet } from 'faker';

// Const.
import { CITY_LOCATIONS, GOODS } from './mock';
import { CITY_NAMES, OFFER_TYPES } from '../const';

// Types.
import type { Offer, CityName, OfferType, Offers } from '../types/offers';
import type { Comments, ExtraUserData, UserComment } from '../types/user-data';
import type { SelectedOffer } from '../types/selected-offer';
import type { RoundedRatingValue } from '../types/general';

const makeFakeCity = (): CityName => helpers.randomize([...CITY_NAMES]);

const makeFakeOffer = (): Offer => {
  const cityName = makeFakeCity();
  const cityLocation = CITY_LOCATIONS[cityName];
  const offerType: OfferType = helpers.randomize([...OFFER_TYPES]);
  const rating = datatype.number({ min: 1, max: 5 });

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
  const rating = datatype.number({ min: 1, max: 5 });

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
  const rating = datatype.number({ min: 1, max: 5 }) as RoundedRatingValue;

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

const makeFakeUserAccountData = (): ExtraUserData => ({
  name: name.findName(),
  avatarUrl: image.avatar(),
  isPro: datatype.boolean(),
  email: internet.email(),
  token: datatype.uuid(),
});

export {
  makeFakeOffer,
  makeFakeSelectedOffer,
  makeFakeComment,
  makeFakeOffers,
  makeFakeComments,
  makeFakeCity,
  makeFakeUserAccountData,
};
