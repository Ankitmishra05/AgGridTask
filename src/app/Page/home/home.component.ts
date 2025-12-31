import { Component } from '@angular/core';
import { LEARNING_DATA } from 'src/app/Shared/Data/LEARNING_DATA';
import { LearningDay } from 'src/app/Shared/Model/learning-day';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  days: LearningDay[] = LEARNING_DATA;

}
