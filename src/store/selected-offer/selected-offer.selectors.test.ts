import { NameSpace } from '../../const';

// Mock.
import {
  makeFakeComments,
  makeFakeOffers,
  makeFakeSelectedOffer,
} from '../../utils/mock-creators';

// Selectors.
import {
  getComments,
  getCommentsErrorMessage,
  getIsCommentsLoading,
  getIsNearbyLoading,
  getIsSelectedOfferLoading,
  getNearbyErrorMessage,
  getNearbyOffers,
  getSelectedOffer,
  getSelectedOfferErrorMessage,
} from './selected-offer.selectors';

// Types.
import type { State } from '../../types/state';

describe('Selected offer selectors', () => {
  const state: Pick<State, NameSpace.SelectedOffer> = {
    [NameSpace.SelectedOffer]: {
      selectedOffer: makeFakeSelectedOffer(),
      selectedOfferErrorMessage: null,
      isSelectedOfferLoading: false,
      selectedOfferRequestId: null,
    },
  };

  it('should return selected offer', () => {
    const { selectedOffer } = state[NameSpace.SelectedOffer];
    const result = getSelectedOffer(state);
    expect(result).toBe(selectedOffer);
  });

  it('should return null in error message', () => {
    const { selectedOfferErrorMessage } = state[NameSpace.SelectedOffer];
    const result = getSelectedOfferErrorMessage(state);
    expect(result).toBe(selectedOfferErrorMessage);
  });

  it('should return loading status', () => {
    const { isSelectedOfferLoading } = state[NameSpace.SelectedOffer];
    const result = getIsSelectedOfferLoading(state);
    expect(result).toBe(isSelectedOfferLoading);
  });
});

describe('Selected offer nearby selectors', () => {
  const MAX_NEARBY_OFFERS = 3;

  const state: Pick<State, NameSpace.SelectedOfferNearby> = {
    [NameSpace.SelectedOfferNearby]: {
      nearbyOffers: makeFakeOffers(MAX_NEARBY_OFFERS),
      nearbyErrorMessage: null,
      isNearbyLoading: false,
      nearbyOffersRequestId: null,
    },
  };

  it('should return nearby offers', () => {
    const { nearbyOffers } = state[NameSpace.SelectedOfferNearby];
    const result = getNearbyOffers(state);
    expect(result).toEqual(nearbyOffers);
  });

  it('should return loading status', () => {
    const { isNearbyLoading } = state[NameSpace.SelectedOfferNearby];
    const result = getIsNearbyLoading(state);
    expect(result).toBe(isNearbyLoading);
  });

  it('should return null in error message', () => {
    const { nearbyErrorMessage } = state[NameSpace.SelectedOfferNearby];
    const result = getNearbyErrorMessage(state);
    expect(result).toBe(nearbyErrorMessage);
  });
});

describe('Selected offer comments selectors', () => {
  const TEST_AMOUNT_OF_COMMENTS = 4;

  const state: Pick<State, NameSpace.SelectedOfferComments> = {
    [NameSpace.SelectedOfferComments]: {
      comments: makeFakeComments(TEST_AMOUNT_OF_COMMENTS),
      commentsErrorMessage: null,
      isCommentsLoading: false,
      commentsRequestId: null,
    },
  };

  it('should return nearby offers', () => {
    const { comments } = state[NameSpace.SelectedOfferComments];
    const result = getComments(state);
    expect(result).toEqual(comments);
  });

  it('should return loading status', () => {
    const { isCommentsLoading } = state[NameSpace.SelectedOfferComments];
    const result = getIsCommentsLoading(state);
    expect(result).toBe(isCommentsLoading);
  });

  it('should return null in error message', () => {
    const { commentsErrorMessage } = state[NameSpace.SelectedOfferComments];
    const result = getCommentsErrorMessage(state);
    expect(result).toBe(commentsErrorMessage);
  });
});
