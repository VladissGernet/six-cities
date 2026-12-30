import type {
  SelectedOffer,
  SelectedOfferStateType,
} from '../../types/selected-offer';
import { MOCK_SELECTED_OFFER } from '../../utils/mock';
import { clearSelectedOffer, selectedOffer } from './selected-offer.slice';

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

  it('should clear state', () => {
    const testingState = {
      ...initialState,
      selectedOffer: MOCK_SELECTED_OFFER as SelectedOffer,
    };

    const result = selectedOffer.reducer(testingState, clearSelectedOffer());
    expect(result).toEqual(initialState);
  });
});
