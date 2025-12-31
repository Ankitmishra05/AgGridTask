import { Component } from '@angular/core';
import { ColDef, GridReadyEvent } from 'ag-grid-community';
import { GridApi } from 'ag-grid-community';

@Component({
  selector: 'app-d5task1',
  templateUrl: './d5task1.component.html',
  styleUrls: ['./d5task1.component.css']
})
export class D5task1Component {

rowData = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    name: 'Name ' + (i + 1),
    age: 20 + (i % 10)
  }));

  columnDefs: ColDef[] = [
    { field: 'id' },
    { field: 'name' },
    { field: 'age' }
  ];

  defaultColDef: ColDef = {
    sortable: true,
    filter: true,
    resizable: true
  };

  gridApi!: GridApi;
  pageSizes = [5, 10, 20, 50];

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
  }

  onPageSizeChanged(newPageSize: string) {
    this.gridApi.paginationSetPageSize(Number(newPageSize));
  }

}
