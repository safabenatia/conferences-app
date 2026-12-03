import { Organizer } from './organizer';

export interface Conference {
  id: number;
  title: string;
  description: string;
  picture: string;
  address: string;
  nbr_Max: number;
  nbr_Participation: number;
  date: string;
  organizers: Organizer[];
}
