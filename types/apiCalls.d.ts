export type Translatable = Record<string, string>;

export type User = {
  id: number;
  name: string;
  email: string;
  avatar: string;
  google_id: string | number;
  email_verified_at: string;
};

export type Genre = {
  id: number;
  name: Translatable;
};

export type Movie = {
  id: number;
  title: Translatable;
  description: Translatable;
  image: string;
  director: Translatable;
  release_date: string;
  quotes: Quote[];
  genres: Genre[];
};

export type Quote = {
  id: number;
  movie_id: number;
  content: Translatable;
};

export type ResetPasswordDto = {
  emai: string;
  token: string;
} & ResetPasswordFormFields;
