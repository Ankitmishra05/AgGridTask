import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './Page/home/home.component';
import { Task1Component } from './Page/Day-1/task-1/task-1.component';
import { Task2Component } from './Page/Day-1/task-2/task-2.component';
import { NotesComponent } from './Page/notes/notes.component';
import { D2task1Component } from './Page/Day-2/d2task1/d2task1.component';
import { D2task2Component } from './Page/Day-2/d2task2/d2task2.component';
import { D3task1Component } from './Page/Day-3/d3task1/d3task1.component';
import { D3task2Component } from './Page/Day-3/d3task2/d3task2.component';
import { D4task1Component } from './Page/Day-4/d4task1/d4task1.component';
import { D4task2Component } from './Page/Day-4/d4task2/d4task2.component';
import { D5task1Component } from './Page/Day-5/d5task1/d5task1.component';
import { D5task2Component } from './Page/Day-5/d5task2/d5task2.component';
import { D6task1Component } from './Page/Day-6/d6task1/d6task1.component';
import { D6task2Component } from './Page/Day-6/d6task2/d6task2.component';
import { D7task1Component } from './Page/Day-7/d7task1/d7task1.component';



const routes: Routes = [
  {path:'',component:HomeComponent},
  {path:'task-1',component:Task1Component},
  {path:'task-2',component:Task2Component},
  {path:'day2-1',component:D2task1Component},
  {path:'day2-2',component:D2task2Component},
  {path:'day3-1',component:D3task1Component},
  {path:'day3-2',component:D3task2Component},
  {path:'day4-1',component:D4task1Component},
  {path:'day4-2',component:D4task2Component},
   {path:'day5-1',component:D5task1Component},
  {path:'day5-2',component:D5task2Component},
  {path:'day6-1',component:D6task1Component},
  {path:'day6-2',component:D6task2Component},
   {path:'day7-1',component:D7task1Component},

  { path: 'notes/:day', component: NotesComponent },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
