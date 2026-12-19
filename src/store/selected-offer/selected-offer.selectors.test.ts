import { NameSpace } from '../../const';
import type { State } from '../../types/state';
import {
  getCommentsErrorMessage,
  getIsCommentsLoading,
  getIsNearbyLoading,
  getIsSelectedOfferLoading,
  getNearbyErrorMessage,
  getSelectedOfferErrorMessage,
} from './selected-offer.selectors';

describe('Selected offer selectors', () => {
  const state: Pick<State, NameSpace.SelectedOffer> = {
    [NameSpace.SelectedOffer]: {
      selectedOffer: null,
      selectedOfferErrorMessage: null,
      isSelectedOfferLoading: false,
      selectedOfferRequestId: null,
    },
  };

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
  const state: Pick<State, NameSpace.SelectedOfferNearby> = {
    [NameSpace.SelectedOfferNearby]: {
      nearbyOffers: null,
      nearbyErrorMessage: null,
      isNearbyLoading: false,
      nearbyOffersRequestId: null,
    },
  };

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
  const state: Pick<State, NameSpace.SelectedOfferComments> = {
    [NameSpace.SelectedOfferComments]: {
      comments: null,
      commentsErrorMessage: null,
      isCommentsLoading: false,
      commentsRequestId: null,
    },
  };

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
