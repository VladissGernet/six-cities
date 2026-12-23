import { RATING_VALUES, PlacesSortingValue } from '../const';
import type { OfferId } from './offers';

type ImageSizes = {
  imageSizes: {
    width: number;
    height: number;
  };
};

type PlacesSortingValueType =
  (typeof PlacesSortingValue)[keyof typeof PlacesSortingValue];

/**
 * Зависит от константы { RATING_VALUES } from '../const';
 */
type RoundedRatingValue = (typeof RATING_VALUES)[number];

type ActiveMapMarkerId = null | OfferId;

export type {
  ImageSizes,
  PlacesSortingValueType,
  RoundedRatingValue,
  ActiveMapMarkerId,
};
