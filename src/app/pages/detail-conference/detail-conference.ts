import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-detail-conference',
  imports: [CommonModule],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference implements OnInit {
  conference?: Conference;

  constructor(
    private currentRoute: ActivatedRoute,
    private conferenceServiceTs: ConferenceService
  ) {}

  ngOnInit(): void {
    // 1- On affiche toute la liste des conférences du service
    console.log(this.conferenceServiceTs.list);

    // 2- On affiche l'id récupéré depuis l'URL /conference/:id
    console.log(this.currentRoute.snapshot.params['id']);

    // 3- On cherche la conférence qui correspond à cet id
    const id = Number(this.currentRoute.snapshot.params['id']);
    this.conference = this.conferenceServiceTs.list.find(
      conference => conference.id === id
    );
  }
}
