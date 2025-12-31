import { Component } from '@angular/core';
import { ColDef, GridReadyEvent } from 'ag-grid-community';
import { GridApi } from 'ag-grid-community';

@Component({
  selector: 'app-d3task1',
  templateUrl: './d3task1.component.html',
  styleUrls: ['./d3task1.component.css']
})
export class D3task1Component {

   rowData: any[] = [];

  columnDefs: ColDef[] = [
    { field: 'id' },
    { field: 'name' },
    { field: 'age' }
  ];


  gridApi!: GridApi;

  onGridReady(params: GridReadyEvent) {

    this.gridApi = params.api;

    // this.gridApi.setRowData([
    //   { id: 1, name: 'Ankit', age: 22 },
    //   { id: 2, name: 'Amit', age: 21 },
    //   { id: 3, name: 'Sivam', age: 28 },
    // ]);



  }

  loadData(){
    const data=[
       { id: 1, name: 'Ankit', age: 22 },
      { id: 2, name: 'Amit', age: 21 },
      { id: 3, name: 'Sivam', age: 28 },
    ];
    this.gridApi.setGridOption('rowData',data)
  }

}
