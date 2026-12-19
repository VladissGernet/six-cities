import { NameSpace } from '../../const';
import type { State } from '../../types/state';

const getUserAccountData = (state: Pick<State, NameSpace.User>) =>
  state[NameSpace.User].userAccountData;
const getAuthenticationStatus = (state: Pick<State, NameSpace.User>) =>
  state[NameSpace.User].authenticationStatus;
const getAuthErrorMessage = (state: Pick<State, NameSpace.User>) =>
  state[NameSpace.User].authErrorMessage;

export { getAuthenticationStatus, getAuthErrorMessage, getUserAccountData };
