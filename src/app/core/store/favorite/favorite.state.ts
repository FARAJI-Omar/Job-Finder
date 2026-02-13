import { Job } from '../../models/Job';

export interface FavoriteState {
  favorites: Job[];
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
