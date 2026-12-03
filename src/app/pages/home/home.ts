import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { OrganizerList } from '../../components/organizer-list/organizer-list';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, OrganizerList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  // attributs
  title: string = '';
  listConferences: Conference[] = [];
  searchTitle: string = '';

  constructor(private conferenceService: ConferenceService) {}

  ngOnInit() {
    this.title = 'Home 4DAS 9';
    this.listConferences = this.conferenceService.getConferences();
  }

  participate(conference: Conference): void {
    conference.nbr_Participation++;
  }
}
