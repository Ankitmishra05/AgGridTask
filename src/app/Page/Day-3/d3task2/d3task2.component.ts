import { Component } from '@angular/core';
import { ColDef, GridReadyEvent } from 'ag-grid-community';
import { GridApi } from 'ag-grid-community';

@Component({
  selector: 'app-d3task2',
  templateUrl: './d3task2.component.html',
  styleUrls: ['./d3task2.component.css']
})
export class D3task2Component {

   rowData = [
    { id: 1, name: 'Ankit', age: 22 },
    { id: 2, name: 'Amit', age: 21 },
    { id: 3, name: 'Sivam', age: 28 },
  ];

  columnDefs: ColDef[] = [
    { field: 'id' },
    { field: 'name' },
    { field: 'age' }
  ];

  gridApi!: GridApi;

  getRowId = (params: any) => params.data.id;

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
  }

  updateRow() {
    this.gridApi.applyTransaction({
      update: [{ id: 1, name: 'Ankit Mishra', age: 23 }]
    });
  }

  deleteRow() {
    this.gridApi.applyTransaction({
      remove: [{ id: 2 }]
    });
  }

}
