import { AuthenticationStatus, NameSpace } from '../../const';
import type { State } from '../../types/state';
import { getAuthenticationStatus, getAuthErrorMessage } from './user.selectors';

describe('User selectors', () => {
  const state: Pick<State, NameSpace.User> = {
    [NameSpace.User]: {
      authErrorMessage: null,
      authenticationStatus: AuthenticationStatus.Unknown,
      userAccountData: null,
    },
  };

  it('should return null in error message', () => {
    const { authErrorMessage } = state[NameSpace.User];
    const result = getAuthErrorMessage(state);
    expect(result).toBe(authErrorMessage);
  });

  it('should return AuthenticationStatus.Unknown in authentication status', () => {
    const { authenticationStatus } = state[NameSpace.User];
    const result = getAuthenticationStatus(state);
    expect(result).toBe(authenticationStatus);
  });
});
