export type Translatable = Record<string, string>;

export type User = {
  id: number;
  name: string;
  email: string;
  avatar: string;
  google_id: string | number;
  email_verified_at: string;
};

export type Like = {
  user_id: number;
  quote_id: number;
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
  created_at: string;
  content: Translatable;
  likes_count: number;
  likes: Like[];
  comments_count: number;
  comments: Comment[];
  movie: Movie;
  image: string;
  user: User;
};

export type Comment = {
  id: number;
  content: string;
  user: User;
};

export type ResetPasswordDto = {
  emai: string;
  token: string;
} & ResetPasswordFormFields;

export type Notification = {
  id: number;
  sender: User;
  sender_id: number;
  recipient_id: number;
  comment_id: number | null;
  like_id: number | null;
  quote_id: number;
  seen: boolean;
  created_at: string;
};

export type QuoteFilter = {
  "filter[movie.title]": string | null;
  "filter[content]": string | null;
  "filter[search]": string | null;
  page?: number;
};
