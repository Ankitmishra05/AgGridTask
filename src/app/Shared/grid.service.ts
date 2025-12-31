import { Injectable } from '@angular/core';
import { ColDef } from 'ag-grid-community';

@Injectable({
  providedIn: 'root',
})
export class GridService {

  getUserColumnDefs(): ColDef[] {
    return [{ field: 'id' }, { field: 'name' }, { field: 'age' }];
  }

}
