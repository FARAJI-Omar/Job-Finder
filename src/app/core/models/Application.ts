export interface Application {
  id?: string;
  userId: string;
  offerId: string;
  title: string;
  company: string;
  location: string;
  url: string;
  status: 'en_attente' | 'accepté' | 'refusé';
  notes?: string; 
  dateAdded: string;
}