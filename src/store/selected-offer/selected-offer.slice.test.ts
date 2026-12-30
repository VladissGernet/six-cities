import type { SelectedOfferStateType } from '../../types/selected-offer';
import { selectedOffer } from './selected-offer.slice';

describe('Selected offer', () => {
  const initialState: SelectedOfferStateType = {
    selectedOffer: null,
    selectedOfferErrorMessage: null,
    isSelectedOfferLoading: false,
    selectedOfferRequestId: null,
  };

  it('should return initial state with empty action', () => {
    const emptyAction = {
      type: '',
    };
    const result = selectedOffer.reducer(initialState, emptyAction);
    expect(result).toEqual(initialState);
  });

  it('should return initial state with empty action and undefined state', () => {
    const emptyAction = {
      type: '',
    };
    const result = selectedOffer.reducer(undefined, emptyAction);
    expect(result).toEqual(initialState);
  });
});
