// Файл с helpers для работы с offers.

import type { FavoriteOffers } from '../types/offers';
import type { GroupedOffers, Offers } from '../types/offers';
import { filterByProperty } from './utils';

// TODO, написать тесты для groupOffers
// filterFavoriteOffers

/**
 * Преобразует массив предложений в объект сгруппированных городов.
 * @param offers Массив всех предложений.
 * @returns Объект предложений по городам(ключам).
 */
const groupOffers = (offers: Offers): GroupedOffers =>
  offers.reduce((groupedOffers, offer) => {
    const currentOfferCity = offer.city.name;

    if (groupedOffers[currentOfferCity]?.length) {
      groupedOffers[currentOfferCity].push(offer);
    } else {
      groupedOffers[currentOfferCity] = [offer];
    }

    return groupedOffers;
  }, {} as GroupedOffers);

const filterFavoriteOffers = (offers: Offers) =>
  filterByProperty(offers, 'isFavorite', true) as FavoriteOffers;

export { groupOffers, filterFavoriteOffers };
