import { Helmet } from 'react-helmet-async';
import { Link, Navigate } from 'react-router-dom';
import { useRef, useState, type FormEventHandler } from 'react';
import { toast } from 'react-toastify';

import { AppRoute, AuthenticationStatus, CITY_NAMES } from '../../const';
import { getRandomElement } from '../../utils/utils';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';

// Components.
import Page from '../../components/page/page';
import Header from '../../components/header/header';
import Main from '../../components/main/main';
import Container from '../../components/container/container';

// Store.
import { fetchOffersAction, loginAction } from '../../store/api-actions';
import { getAuthenticationStatus } from '../../store/user/user.selectors';
import { changeCity } from '../../store/offers/offers.slice';
import { redirectToRoute } from '../../store/action';

// Types.
import type { CityName } from '../../types/offers';
import type { AuthData } from '../../types/auth-data';

const MIN_LENGTH_PASSWORD = 2;

export default function AuthScreen(): JSX.Element {
  const authenticationStatus = useAppSelector(getAuthenticationStatus);

  const loginRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const dispatch = useAppDispatch();

  if (authenticationStatus === AuthenticationStatus.Auth) {
    return <Navigate to={AppRoute.Root} replace />;
  }

  const submitLogin = async (authData: AuthData): Promise<void> => {
    setIsSubmitting(true);

    try {
      await dispatch(loginAction(authData)).unwrap();

      // После успешной аутентификации необходимо обновить offers для
      // отображения избранных offers.
      await dispatch(fetchOffersAction());
      dispatch(redirectToRoute(AppRoute.Root));
    } catch (error: unknown) {
      toast.error('Failed to log in. Check the data and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit: FormEventHandler = (evt) => {
    evt.preventDefault();
    if (isSubmitting) {
      return;
    }
    if (loginRef.current !== null && passwordRef.current !== null) {
      submitLogin({
        login: loginRef.current.value,
        password: passwordRef.current.value,
      });
    }
  };

  const randomCity = getRandomElement<CityName>(CITY_NAMES);

  const handleRandomCityClick = () => {
    if (randomCity) {
      dispatch(changeCity(randomCity));
    }
  };

  const authTitleStatus = isSubmitting ? 'Signing in…' : 'Sign in';

  return (
    <Page>
      <Helmet>
        <title>{authTitleStatus}</title>
      </Helmet>
      <Header isHeaderNoNav />
      <Main>
        <Container className="page__login-container container">
          <section className="login">
            <h1 className="login__title">{authTitleStatus}</h1>
            <form
              onSubmit={handleSubmit}
              className="login__form form"
              action="#"
              method="post"
            >
              <div className="login__input-wrapper form__input-wrapper">
                <label className="visually-hidden" htmlFor="email">
                  E-mail
                </label>
                <input
                  id="email"
                  ref={loginRef}
                  className="login__input form__input"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="Email"
                  required
                />
              </div>
              <div className="login__input-wrapper form__input-wrapper">
                <label className="visually-hidden" htmlFor="password">
                  Password
                </label>
                <input
                  ref={passwordRef}
                  className="login__input form__input"
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Password"
                  pattern="^.*(?=.*[a-zA-Z])(?=.*\d).*$"
                  title="Password must be longer than or equal to 2 characters"
                  minLength={MIN_LENGTH_PASSWORD}
                  required
                />
              </div>
              <button
                className="login__submit form__submit button"
                type="submit"
                disabled={isSubmitting}
              >
                {authTitleStatus}
              </button>
            </form>
          </section>
          <section className="locations locations--login locations--current">
            <div className="locations__item">
              <Link
                className="locations__item-link"
                to={AppRoute.Root}
                onClick={handleRandomCityClick}
              >
                <span>{randomCity}</span>
              </Link>
            </div>
          </section>
        </Container>
      </Main>
    </Page>
  );
}
