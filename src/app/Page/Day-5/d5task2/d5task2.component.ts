import { Component } from '@angular/core';
import { ColDef } from 'ag-grid-community';

@Component({
  selector: 'app-d5task2',
  templateUrl: './d5task2.component.html',
  styleUrls: ['./d5task2.component.css']
})
export class D5task2Component {

rowData = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    name: 'User ' + (i + 1),
    age: 20 + (i % 10)
  }));

  columnDefs: ColDef[] = [
    { field: 'id' },
    { field: 'name' },
    { field: 'age' }
  ];

  defaultColDef: ColDef = {
    sortable: true,
    filter: true
  };


  rowHeight = 40;
  rowBuffer = 5;


}
