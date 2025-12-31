import { Component } from '@angular/core';
import { ColDef, GridReadyEvent } from 'ag-grid-community';
import { GridApi } from 'ag-grid-community';

@Component({
  selector: 'app-d4task2',
  templateUrl: './d4task2.component.html',
  styleUrls: ['./d4task2.component.css']
})
export class D4task2Component {

   rowData = [
    { id: 1, name: 'Ankit', age: 22 },
    { id: 2, name: 'Amit', age: 21 },
    { id: 3, name: 'Sivam', age: 28 },
    { id: 4, name: 'Aryan', age: 25 },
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

    gridApi!: GridApi;

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
  }

   filterByNameAnkit() {
    this.gridApi.setFilterModel({
      name: { filterType: 'text', type: 'contains', filter: 'Ankit' }
    });
    this.gridApi.onFilterChanged();
  }

    filterByNameAndAge() {
    this.gridApi.setFilterModel({
      name: { filterType: 'text', type: 'contains', filter: 'Amit' },
      age: { filterType: 'number', type: 'greaterThan', filter: 20 }
    });
    this.gridApi.onFilterChanged();
  }

   clearFilters() {
    this.gridApi.setFilterModel(null);
    this.gridApi.onFilterChanged();
  }




}
