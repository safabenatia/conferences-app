import { Injectable } from '@angular/core';
import { Conference } from '../models/conference';
import { Organizer } from '../models/organizer';
import { ORGANIZERS } from '../data/organizers';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  list: Conference[] = [
    {
      id: 1,
      title: 'Angular Conference',
      description: 'Angular Conference Developer',
      address: 'ESPRIT-Tunisia',
      nbr_Max: 50,
      nbr_Participation: 48,
      date: '10-12-2026',
      picture: 'https://picsum.photos/seed/conf1/600/400',
      organizers: [ORGANIZERS[0], ORGANIZERS[1]]
    },
    {
      id: 2,
      title: 'Angular React',
      description: 'Angular Conference Developer',
      address: 'ESPRIT-Tunisia',
      nbr_Max: 50,
      nbr_Participation: 50,
      date: '10-11-2026',
      picture: 'https://picsum.photos/seed/conf2/600/400',
      organizers: []
    },
    {
      id: 3,
      title: 'DevOps & Cloud',
      description: 'CI/CD, Docker et cloud',
      address: 'ESPRIT-Tunisia',
      nbr_Max: 40,
      nbr_Participation: 10,
      date: '20-01-2027',
      picture: 'https://picsum.photos/seed/conf3/600/400',
      organizers: [ORGANIZERS[0], ORGANIZERS[2], ORGANIZERS[3]]
    }
  ];

  // Liste des conférences (celle qui était déclarée dans home.ts)
  getConferences(): Conference[] {
    return this.list;
  }

  getConferenceById(id: number): Conference | undefined {
    return this.list.find(conference => conference.id === id);
  }

  // Les organisateurs avec leurs images (picture)
  getOrganizers(): Organizer[] {
    return ORGANIZERS;
  }
}
