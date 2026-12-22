import { AuthenticationStatus, NameSpace } from '../../const';
import type { State } from '../../types/state';
import { makeFakeUserAccountData } from '../../utils/mock-creators';
import {
  getAuthenticationStatus,
  getAuthErrorMessage,
  getUserAccountData,
} from './user.selectors';

describe('User selectors', () => {
  const state: Pick<State, NameSpace.User> = {
    [NameSpace.User]: {
      authErrorMessage: null,
      authenticationStatus: AuthenticationStatus.Auth,
      userAccountData: makeFakeUserAccountData(),
    },
  };

  it('should return null in error message', () => {
    const { authErrorMessage } = state[NameSpace.User];
    const result = getAuthErrorMessage(state);
    expect(result).toBe(authErrorMessage);
  });

  it('should return AuthenticationStatus.Auth in authentication status', () => {
    const { authenticationStatus } = state[NameSpace.User];
    const result = getAuthenticationStatus(state);
    expect(result).toBe(authenticationStatus);
  });

  it('should return fake user account data', () => {
    const { userAccountData } = state[NameSpace.User];
    const result = getUserAccountData(state);
    expect(result).toBe(userAccountData);
  });
});
