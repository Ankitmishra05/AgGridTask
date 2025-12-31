import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AgGridModule } from 'ag-grid-angular';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NavbarComponent } from './navbar/navbar.component';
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



@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HomeComponent,
    Task1Component,
    Task2Component,
    NotesComponent,
    D2task1Component,
    D2task2Component,
    D3task1Component,
    D3task2Component,
    D4task1Component,
    D4task2Component,
    D5task1Component,
    D5task2Component,
    D6task1Component,
    D6task2Component,
    D7task1Component,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    AgGridModule,
    NgbModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
