import { Component } from '@angular/core';
import { GridApi, GridReadyEvent } from 'ag-grid-community';
import { ColDef } from 'ag-grid-community';

@Component({
  selector: 'app-d6task2',
  templateUrl: './d6task2.component.html',
  styleUrls: ['./d6task2.component.css']
})
export class D6task2Component {


  rowData = [
    { id: 1, name: 'Ankit', age: 22 },
    { id: 2, name: 'Amit', age: 21 }
  ];

  columnDefs: ColDef[] = [
    { field: 'id' },
    {
      field: 'name',
      editable: true
    },
    {
      field: 'age',
      editable: true,
      valueSetter: (params) => {
        const newAge = Number(params.newValue);


        if (newAge > 0 && newAge <= 100) {
          params.data.age = newAge;
          return true;
        }

        alert('Age must be between 1 and 100');
        return false;
      }
    }
  ];

  gridApi!: GridApi;

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
  }

    onCellValueChanged(event: any) {
    this.gridApi.applyTransaction({
      update: [event.data]
    });

    console.log('Persisted row:', event.data);
  }
}


