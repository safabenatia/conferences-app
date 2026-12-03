import { Component } from '@angular/core';
import { Organizer } from '../../models/organizer';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-organizer-list',
  imports: [],
  templateUrl: './organizer-list.html',
  styleUrl: './organizer-list.css',
})
export class OrganizerList {
  organizers: Organizer[] = [];

  constructor(private conferenceService: ConferenceService) {
    this.organizers = this.conferenceService.getOrganizers();
  }
}
