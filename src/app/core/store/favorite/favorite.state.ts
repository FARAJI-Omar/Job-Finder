import { Job } from '../../models/Job';

export interface FavoriteState {
  favorites: Job[];
  loading: boolean;
  error: string | null;
}

export const initialFavoriteState: FavoriteState = {
  favorites: [],
  loading: false,
  error: null,
};
