import { Component } from '@angular/core';
import { ColDef } from 'ag-grid-community';

@Component({
  selector: 'app-d4task1',
  templateUrl: './d4task1.component.html',
  styleUrls: ['./d4task1.component.css']
})
export class D4task1Component {

   rowData = [
    { id: 1, name: 'Ankit', age: 22 },
    { id: 2, name: 'Amit', age: 21 },
    { id: 3, name: 'Sivam', age: 28 },
  ];

  columnDefs: ColDef[] = [
  { field: 'id', filter: 'agNumberColumnFilter', floatingFilter: true },
  { field: 'name', filter: 'agTextColumnFilter', floatingFilter: true },
  { field: 'age', filter: 'agNumberColumnFilter', floatingFilter: true }
];

defaultColDef: ColDef = {
  sortable: true,
  filter: true,
  floatingFilter: true,
  resizable: true
};


}
