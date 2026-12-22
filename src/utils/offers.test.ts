import { filterFavoriteOffers, groupOffers } from './offers';
import {
  MOCK_OFFERS,
  MOCK_GROUPED_OFFERS_RESULT,
  MOCK_FAVORITE_OFFERS,
} from './mock';

describe('Function: groupOffers', () => {
  it('should return grouped offers', () => {
    const result = groupOffers(MOCK_OFFERS);
    expect(result).toEqual(MOCK_GROUPED_OFFERS_RESULT);
  });

  it('should return empty object when offers array is empty', () => {
    expect(groupOffers([])).toEqual({});
  });
});

describe('Function: filterFavoriteOffers', () => {
  it('should return filtered offers', () => {
    const result = filterFavoriteOffers(MOCK_OFFERS);
    expect(result).toEqual(MOCK_FAVORITE_OFFERS);
  });
});
