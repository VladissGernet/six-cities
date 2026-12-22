import type { ChangeEventHandler, FormEventHandler } from 'react';
import type { RoundedRatingValue } from './general';

type ReviewHandleChange = ChangeEventHandler<HTMLInputElement>;
type ReviewSubmit = FormEventHandler<HTMLFormElement>;
type ReviewHandleText = ChangeEventHandler<HTMLTextAreaElement>;
type ReviewText = string;
type SubmitReviewType = (rating: RoundedRatingValue) => Promise<void>;

export type {
  ReviewHandleChange,
  ReviewSubmit,
  ReviewHandleText,
  ReviewText,
  SubmitReviewType,
};
