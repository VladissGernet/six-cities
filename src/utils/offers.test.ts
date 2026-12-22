import { groupOffers } from './offers';
import { MOCK_OFFERS, MOCK_GROUPED_OFFERS_RESULT } from './mock';

describe('Offers utils', () => {
  it('should return grouped offers', () => {
    const result = groupOffers(MOCK_OFFERS);
    expect(result).toEqual(MOCK_GROUPED_OFFERS_RESULT);
  });

  it('should return empty object when offers array is empty', () => {
    expect(groupOffers([])).toEqual({});
  });
});
