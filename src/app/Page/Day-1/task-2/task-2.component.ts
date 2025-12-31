import { Component } from '@angular/core';
import { ColDef, GridReadyEvent } from 'ag-grid-community';
import { GridApi } from 'ag-grid-community';

@Component({
  selector: 'app-task-2',
  templateUrl: './task-2.component.html',
  styleUrls: ['./task-2.component.css']
})
export class Task2Component {


  columnDefs:ColDef[]=[
    {field:'id'},
    {field:'name'},
    {field:'age'}
  ];

  rowData=[
    {id:1,name:'Ankit Mishra',age:22},
    {id:1,name:'Sivam Jha',age:28},
    {id:1,name:'Amit Pandey',age:25},
    {id:1,name:'Aryan Dave',age:23},
    {id:1,name:'Shilwant sir',age:29},
  ];

    gridapi!:GridApi;

    onGridReady(params: GridReadyEvent){
      this.gridapi = params.api;
    }

    getSelected(){
      const getSelectedRows = this.gridapi.getSelectedRows();
      console.log(getSelectedRows)
    }

}
