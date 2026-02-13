import { Application } from '../../models/Application';

export interface ApplicationState {
  applications: Application[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
  loading: boolean;
  error: string | null;
}

export const initialApplicationState: ApplicationState = {
  applications: [],
  currentPage: 1,
  totalPages: 0,
  totalItems: 0,
  loading: false,
  error: null,
};
