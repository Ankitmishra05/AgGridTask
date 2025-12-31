import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LEARNING_DATA } from 'src/app/Shared/Data/LEARNING_DATA';
import { LearningDay } from 'src/app/Shared/Model/learning-day';

@Component({
  selector: 'app-notes',
  templateUrl: './notes.component.html',
  styleUrls: ['./notes.component.css']
})
export class NotesComponent {
  dayData!: LearningDay;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const day = Number(this.route.snapshot.paramMap.get('day'));
    this.dayData = LEARNING_DATA.find(d => d.day === day)!;
  }
}
