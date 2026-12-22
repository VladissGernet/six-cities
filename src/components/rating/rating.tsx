import cn from 'classnames';

/** 100 / 5 = 20 (100 - 100% ширины элемента, а 5 - максимальное количество звезд.) */
const PERCENT_PER_STAR = 20;

type RatingProps = {
  // Не путать с RoundedRatingValue, здесь дробное число.
  rating: number;
  /** Внешний контейнер: place-card__rating / offer__rating */
  rootClassName?: string;
  /** Контейнер звёзд: place-card__stars / offer__stars */
  starsWrapperClassName?: string;
  /** Контейнер числового значения (если нужен): offer__rating-value */
  valueClassName?: string;
  /** Показывать ли числовое значение */
  showValue?: boolean;
};

export default function Rating({
  rating,
  rootClassName,
  starsWrapperClassName,
  valueClassName,
  showValue = false,
}: RatingProps): JSX.Element {
  /** Расчет получения ширины полосы закрашиваний фона звезд рейтинга. */
  const finalWidth = `${Math.round(rating) * PERCENT_PER_STAR}%`;

  return (
    <div className={cn(`${rootClassName}__rating`, 'rating')}>
      <div className={cn(starsWrapperClassName, 'rating__stars')}>
        <span style={{ width: finalWidth }}></span>
        <span className="visually-hidden">Rating</span>
      </div>
      {showValue && (
        <span className={cn(valueClassName, 'rating__value')}>{rating}</span>
      )}
    </div>
  );
}
