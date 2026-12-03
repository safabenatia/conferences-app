import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-listconfernce',
  imports: [CommonModule, RouterLink],
  templateUrl: './listconfernce.html',
  styleUrl: './listconfernce.css',
})
export class ListConference implements OnInit {
  listConferences: Conference[] = [];

  constructor(private conferenceService: ConferenceService) {}

  ngOnInit(): void {
    this.listConferences = this.conferenceService.getConferences();
  }
}
