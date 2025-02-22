export type User = {
  id: number;
  name: string;
  email: string;
  avatar: string;
  google_id: string | number;
  email_verified_at: string;
};

export type Movie = {
  id: number;
  title: string;
  description: string;
  image: string;
  director: string;
  release_date: string;
  quotes: Quote[];
};

export type Quote = {
  id: number;
  movie_id: number;
  content: string;
};

export type ResetPasswordDto = {
  emai: string;
  token: string;
} & ResetPasswordFormFields;
