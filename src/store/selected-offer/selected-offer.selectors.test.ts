import { NameSpace } from '../../const';
import type { State } from '../../types/state';
import {
  getIsSelectedOfferLoading,
  getSelectedOfferErrorMessage,
} from './selected-offer.selectors';

describe('Selected Offer Selectors', () => {
  const state: Pick<State, NameSpace.SelectedOffer> = {
    [NameSpace.SelectedOffer]: {
      selectedOffer: null,
      selectedOfferErrorMessage: null,
      isSelectedOfferLoading: false,
      selectedOfferRequestId: null,
    },
  };

  it('should return error message', () => {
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
