import { Favorite } from '../../models/Favorite';

export interface FavoriteState {
  favorites: Favorite[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
  loading: boolean;
  error: string | null;
}

export const initialFavoriteState: FavoriteState = {
  favorites: [],
  currentPage: 1,
  totalPages: 0,
  totalItems: 0,
  loading: false,
  error: null,
};
