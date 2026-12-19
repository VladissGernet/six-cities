import { NameSpace } from '../../const';
import type { State } from '../../types/state';

const getSelectedOffer = (state: Pick<State, NameSpace.SelectedOffer>) =>
  state[NameSpace.SelectedOffer].selectedOffer;
const getSelectedOfferErrorMessage = (
  state: Pick<State, NameSpace.SelectedOffer>,
) => state[NameSpace.SelectedOffer].selectedOfferErrorMessage;
const getIsSelectedOfferLoading = (
  state: Pick<State, NameSpace.SelectedOffer>,
) => state[NameSpace.SelectedOffer].isSelectedOfferLoading;

const getNearbyOffers = (state: Pick<State, NameSpace.SelectedOfferNearby>) =>
  state[NameSpace.SelectedOfferNearby].nearbyOffers;
const getIsNearbyLoading = (
  state: Pick<State, NameSpace.SelectedOfferNearby>,
) => state[NameSpace.SelectedOfferNearby].isNearbyLoading;
const getNearbyErrorMessage = (
  state: Pick<State, NameSpace.SelectedOfferNearby>,
) => state[NameSpace.SelectedOfferNearby].nearbyErrorMessage;

const getComments = (state: Pick<State, NameSpace.SelectedOfferComments>) =>
  state[NameSpace.SelectedOfferComments].comments;
const getIsCommentsLoading = (
  state: Pick<State, NameSpace.SelectedOfferComments>,
) => state[NameSpace.SelectedOfferComments].isCommentsLoading;
const getCommentsErrorMessage = (
  state: Pick<State, NameSpace.SelectedOfferComments>,
) => state[NameSpace.SelectedOfferComments].commentsErrorMessage;

export {
  getSelectedOffer,
  getSelectedOfferErrorMessage,
  getIsSelectedOfferLoading,
  getNearbyOffers,
  getComments,
  getIsNearbyLoading,
  getNearbyErrorMessage,
  getIsCommentsLoading,
  getCommentsErrorMessage,
};
