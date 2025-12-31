import { Component } from '@angular/core';
import { ColDef } from 'ag-grid-community';
import { GridService } from 'src/app/Shared/grid.service';

@Component({
  selector: 'app-d2task2',
  templateUrl: './d2task2.component.html',
  styleUrls: ['./d2task2.component.css'],
})
export class D2task2Component {
  columnDefs: ColDef[];

  rowData = [
    { id: 1, name: 'Ankit', age: 22 },
    { id: 2, name: 'Amit', age: 21 },
  ];

  defaultColDef: ColDef = {
    sortable: true,
    filter: true,
    resizable: true,
  };

  constructor(private gridService: GridService) {
    this.columnDefs = this.gridService.getUserColumnDefs();
  }
}
