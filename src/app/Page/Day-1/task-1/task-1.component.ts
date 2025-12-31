import { Component } from '@angular/core';
import { ColDef } from 'ag-grid-community';


@Component({
  selector: 'app-task-1',
  templateUrl: './task-1.component.html',
  styleUrls: ['./task-1.component.css']
})
export class Task1Component {


  rowData=[
    {id:1,name:'Ankit Mishra',age:22},
    {id:1,name:'Amit Mishra',age:24},
    {id:1,name:'Aryan Mishra',age:21},
    {id:1,name:'Sivam Mishra',age:24},
    {id:1,name:'Kartik Mishra',age:23},
  ]

  columnDefs:ColDef[]=[
    {headerName:'ID',field:'id',sortable:true},
    {headerName:'Name',field:'name',sortable:true},
    {headerName:'Age',field:'age',sortable:true}
  ];



}
