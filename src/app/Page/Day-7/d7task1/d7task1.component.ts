import { Component } from '@angular/core';
import { ColDef, GridReadyEvent } from 'ag-grid-community';
import { GridApi } from 'ag-grid-community';

@Component({
  selector: 'app-d7task1',
  templateUrl: './d7task1.component.html',
  styleUrls: ['./d7task1.component.css']
})
export class D7task1Component {
rowData = [
    { id: 1, name: 'Ankit', age: 22 },
    { id: 2, name: 'Amit', age: 21 },
    { id: 3, name: 'Sivam', age: 28 }
  ];

  columnDefs: ColDef[] = [
    { field: 'id' },
    { field: 'name' },
    { field: 'age' },
    {
      headerName: 'Actions',
      cellRenderer: (params: any) => {
        return `
          <button class="edit-btn">Edit</button>
          <button class="delete-btn">Delete</button>
        `;
      },
      cellRendererParams: {},
      width: 150
    }
  ];

  gridApi!: GridApi;

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;


    this.gridApi.addEventListener('cellClicked', this.onCellClicked.bind(this));
  }

  onCellClicked(event: any) {
    if (event.colDef.headerName === 'Actions') {
      const clickedButton = event.event.target as HTMLButtonElement;
      if (clickedButton.classList.contains('edit-btn')) {
        this.editRow(event.data);
      } else if (clickedButton.classList.contains('delete-btn')) {
        this.deleteRow(event.data);
      }
    }
  }

  editRow(data: any) {
    const newName = prompt('Enter new name', data.name);
    if (newName) {
      this.gridApi.applyTransaction({ update: [{ ...data, name: newName }] });
    }
  }

  deleteRow(data: any) {
    this.gridApi.applyTransaction({ remove: [data] });
  }
}
