import { LearningDay } from "../Model/learning-day";


export const LEARNING_DATA: LearningDay[] = [
  {
    day: 1,
    title: 'AG Grid Fundamentals & Lifecycle',
    keyConcepts: [
      'Why AG Grid is used in enterprise applications',
      'Community vs Enterprise (real paid features)',
      'Grid lifecycle: grid initialization, column initialization, row rendering, Angular change detection'
    ],
    tasks: [
      { id: 1, title: 'Install AG Grid in Angular' },
      { id: 2, title: 'Render first grid using rowData and columnDefs' },
      { id: 3, title: 'Capture gridApi in onGridReady' },

    ],
    notes: [
     {
        title: 'Why do enterprise applications prefer AG Grid?',
        content: 'AG Grid is used in enterprise applications because it can handle large datasets with high performance, offers advanced grid features, and is highly customizable.'
      },
      {
        title: 'Explain AG Grid lifecycle.',
        content: 'AG Grid lifecycle has three main stages:1)Grid Initialization 2)Column Initialization 3)Row Rendering & Updates'
      },
      {
        title:'Column Initialization',
        content:'Columns are initialized: After grid is ready , Based on columnDefs or defaultColDef'
      },
      {
        title:'What is Row Rendering in AG Grid?',
        content:'Row Rendering = AG Grid ka process jisme rows create, display, reuse, update aur destroy ki jaati hain DOM me.'
      },
      {
        title:'Why capture gridApi?',
        content:'gridApi is the main API to interact with the grid programmatically.With gridApi you can: Update rows:1) setRowData() / applyTransaction() 2)Get selected rows: getSelectedRows() 3)Refresh grid: refreshCells() 4)Export to CSV / Excel (Enterprise) 5)Resize columns: sizeColumnsToFit()'
      }
    ]
  },

  {
    day: 2,
    title: 'Column Definitions & Architecture',
    keyConcepts: [
      'fild vs valueGetter',
      'ValueFormatter vs CellRenderer',
      'Column Types',
      'defaultColDef performance impact',
      'Column factory / service pattern'
    ],
    tasks: [
      { id: 1, title: 'Create reusable defaultColDef' },
      { id: 2, title: 'Move column definations into a GridService' }
    ],
    notes :[
  {
    title: 'What is field?',
    content: 'field directly rowData ke property ka naam hota hai. Ye grid ko batata hai ki kaunsa data cell me show karna hai.'
  },
  {
    title: 'What is valueGetter?',
    content: 'valueGetter ek function hota hai jo custom logic ke through value calculate karta hai. Jab data combine ya calculate karna ho tab use hota hai.'
  },
  {
    title: 'valueGetter – Practical Use',
    content: 'Use valueGetter when data ko combine karna ho jaise firstName + lastName ya calculated fields (age from DOB).'
  },
  {
    title: 'What is valueFormatter?',
    content: 'valueFormatter sirf value ka display format change karta hai. Actual value same rehti hai, sirf UI me format hota hai.'
  },
  {
    title: 'valueFormatter – When to Use',
    content: 'Currency formatting, date formatting, percentage display, units jaise kg, %, ₹ show karne ke liye.'
  },
  {
    title: 'What is cellRenderer?',
    content: 'cellRenderer tab use hota hai jab cell ke andar custom HTML ya UI render karna ho jaise button, icon, badge ya link.'
  },
  {
    title: 'cellRenderer – Use Cases',
    content: 'Edit/Delete buttons, status badges, icons, links, actions column aur conditional styling ke liye use hota hai.'
  },
  {
    title: 'What are Column Types?',
    content: 'Column Types reusable column configurations hote hain. Ek baar define karo aur multiple columns me reuse karo.'
  },
  {
    title: 'Why Column Types are used?',
    content: 'Repeated column settings avoid karne, code clean rakhne aur maintainability improve karne ke liye.'
  },
  {
    title: 'Column Types vs defaultColDef',
    content: 'Column Types selected columns pe apply hote hain aur reusable hote hain, jabki defaultColDef sabhi columns pe global apply hota hai.'
  },
  {
    title: 'What is defaultColDef?',
    content: 'defaultColDef ek global configuration hota hai jo automatically har column pe apply hota hai jaise sorting, filtering, resizing.'
  },
  {
    title: 'defaultColDef Performance Impact',
    content: 'defaultColDef khud performance slow nahi karta, lekin agar heavy features jaise cellRenderer ya complex logic daala ho to performance impact ho sakta hai.'
  }
]
  },
  {
    day: 3,
    title: 'Grid API & Data Update Patterns (Critical)',
    keyConcepts: [
      'setRowData() - initial load only',
      'applyTransaction() - CRUD operations',
      'applyTransactionAsync() - bulk updates',
      'refreshCells() vs redrawRows()',
      'setQuickFilter()'
    ],
    tasks: [
      { id: 1, title: 'Load data using setRowData' },
      { id: 2, title: 'Update and delete rows using applyTransaction' }
    ],
    notes: [
  {
    title: 'setRowData()',
    content: `- Grid API ka method jo grid ke rowData ko update karta hai
- Syntax: gridApi.setRowData(newData)
- Existing rows ko replace karta hai
- Grid ko re-render karta hai
- Mostly dynamic data ya API call ke liye use hota hai
- Type: Synchronous
- Use case: Chhoti ya medium size grids, jab changes immediate chahiye
- Note: gridOptions cannot replace setRowData`
  },
  {
    title: 'applyTransactionAsync()',
    content: `- Grid API ka method for batch / bulk updates
- Type: Asynchronous / Deferred
- Multiple row changes (add / update / remove) ko queue me apply karta hai
- Grid ek hi baar affected rows render karta hai, multiple calls merge ho sakte hain
- Use case: Large datasets, multiple simultaneous updates, bulk operations`
  },
  {
    title: 'redrawRows()',
    content: `- Purpose: Pure rows ko redraw karta hai, including cellRenderers and full row rendering
- Use case: Jab row structure ya cellRenderer conditionally change ho
- Render: Full row(s) redraw hote hain → thoda heavy operation`
  },
  {
    title: 'refreshCells()',
    content: `- Purpose: Sirf cells ke content ko refresh karta hai
- Use case: Jab row data change ho gaya hai ya cellRenderer/valueFormatter/valueGetter update karna ho
- Render: Sirf cells re-render hote hain, rows ka structure ya height change nahi hota`
  }
]

  },
  {
    day: 4,
    title: 'Sorting, Filtering & UX Control',
    keyConcepts: [
      'Client-side sorting and filtering',
      'Text / Number / Date filters',
      'Floating filters',
      'Filter models and debouncing',
    ],
    tasks: [
      { id: 1, title: 'Implement multi-column filtering' },
      { id: 2, title: 'Apply filters programmatically using Grid API' }
    ],
 notes: [
  {
    title: 'Client-side Sorting',
    content: `- Grid automatically sort karta hai rows locally (browser me) without server call
- Enable karne ke liye column level pe: sortable: true
- Ya global defaultColDef me: defaultColDef.sortable = true`
  },
  {
    title: 'Client-side Filtering',
    content: `- Grid rows ko locally filter karta hai based on filter value
- Enable karne ke liye column level pe: filter: true
- Ya global defaultColDef me: defaultColDef.filter = true
- Types of filters:
   1. Text Filter – string columns
   2. Number Filter – numeric columns
   3. Date Filter – date columns
- Users column header ke filter menu se filter apply karte hain`
  },
  {
    title: 'Floating Filters',
    content: `- Definition: Small input box column header ke niche, inline filtering allow karta hai
- Purpose: Users ko directly column ke upar filter apply karne ka fast way
- Works with: Text, Number, Date filters
- Enable:
   • Column level: floatingFilter: true
   • Global level: defaultColDef.floatingFilter = true`
  },
  {
    title: 'Filter Models',
    content: `- Definition: Object representation jo current filter state ko hold karta hai
- Purpose:
   • Programmatically filters ko get/set karne ke liye
   • Custom logic ya API calls ke saath integrate karne ke liye
- Methods:
   • getFilterModel() → retrieve current filter state
   • setFilterModel(model) → apply filter programmatically`
  },
  {
    title: 'Debouncing Filters',
    content: `- Problem: Agar user type karte hi filter apply ho, to API call ya heavy operation repeatedly trigger ho sakta hai
- Solution: Debouncing → filter apply thoda delay ke saath ho
- Example: setTimeout + clearTimeout for 300ms delay on input`
  }
]

  },
  {
    day: 5,
    title: 'Pagination & Performance Basics',
    keyConcepts: [
      'Pagination vs virtual scrolling',
      'Page size selector',
      'Row buffering and DOM recycling',
      'Why autoHeight is risky',
    ],
    tasks: [
      { id: 1, title: 'Add pagination with page size options' },
      { id: 2, title: 'Tune rowHeight and rowBuffer' }
    ],
   notes: [
  {
    title: 'Pagination',
    content: 'Pagination grid ke rows ko multiple pages me divide karta hai. Har page par limited number of rows show hoti hain, jaise 10, 20 ya 50. Ye client-side ya server-side dono ke saath use ho sakta hai.'
  },
  {
    title: 'Virtual Scrolling (Row Virtualization)',
    content: 'Virtual scrolling me grid sirf wahi rows render karta hai jo screen par visible hoti hain. Scroll karte waqt new rows dynamically render hoti hain, jisse large datasets me performance better hoti hai.'
  },
  {
    title: 'Pagination vs Virtual Scrolling',
    content: 'Pagination page-based navigation deta hai jabki virtual scrolling continuous scrolling provide karta hai. Pagination structured navigation ke liye best hai, aur virtual scrolling large datasets ke liye performance optimized hota hai.'
  },
  {
    title: 'Page Size Selector',
    content: 'Page Size Selector ek dropdown ya input hota hai jisse user decide karta hai ki ek page me kitni rows dikhani hain (jaise 10, 20, 50). Isse user ko grid view par flexibility milti hai.'
  },
  {
    title: 'Row Buffering',
    content: 'Row buffering ka matlab hai viewport ke upar aur neeche thodi extra rows ko pehle se render karna. Iska purpose smooth scrolling experience dena hota hai bina lag ke.'
  },
  {
    title: 'rowHeight',
    content: 'rowHeight har grid row ki height define karta hai. Example: rowHeight = 40 ka matlab har row zyada height ki hogi, jisse text readable aur breathable dikhega.'
  },
  {
    title: 'rowBuffer',
    content: 'rowBuffer batata hai ki viewport ke upar aur neeche kitni extra rows render hongi. Example: rowBuffer = 5 ka matlab upar aur neeche 5 extra rows render hongi, jisse smooth scrolling milegi aur DOM nodes limited rahenge.'
  },
  {
    title: 'Performance Best Practice',
    content: 'Better performance ke liye fixed rowHeight use karni chahiye aur rowBuffer ko 5–10 ke beech rakhna chahiye, especially large datasets ke case me.'
  }]
  },
  {
    day: 6,
    title: 'Editing & cellValueChanged',
    keyConcepts: [
      'Editing lifecycle',
      'valueGetter/ valueSetter',
      'cellValueChanged behavior',
      'Validation and rollback strategy',
    ],
    tasks: [
      { id: 1, title: 'Create editable grid with validation' },
      { id: 2, title: 'Persist changes using applyTransaction' }
    ],
    notes: [
      {
        title: 'rowData',
        content: 'rowData represents actual data shown in grid rows. It can be updated dynamically.'
      },
      {
        title: 'columnDefs',
        content: 'columnDefs define column structure, header names, cell renderers and sorting.'
      }
    ]
  },
  {
    day: 7,
    title: 'Cell Renderers',
    keyConcepts: [
      'Renderer vs formatter',
      'Angular renderer lifecycle',
      'cellRendererParams',
      'context for parent communication',
    ],
    tasks: [
      { id: 1, title: 'Create Edit /Delete action column' },
      { id: 2, title: 'Trigger parent actions from renderer' }
    ],
    notes: [
      {
        title: 'rowData',
        content: 'rowData represents actual data shown in grid rows. It can be updated dynamically.'
      },
      {
        title: 'columnDefs',
        content: 'columnDefs define column structure, header names, cell renderers and sorting.'
      }
    ]
  },
  {
    day: 8,
    title: 'Cell Editors',
    keyConcepts: [
      'Cell editor lifecycle (aglnit, getValue)',
      'Popup vs inline editors',
      'Editor and renderer combination',
    ],
    tasks: [
      { id: 1, title: 'Create custom dropdown editor' },
      { id: 2, title: 'Use editor for status / role columns' }
    ],
    notes: [
      {
        title: 'rowData',
        content: 'rowData represents actual data shown in grid rows. It can be updated dynamically.'
      },
      {
        title: 'columnDefs',
        content: 'columnDefs define column structure, header names, cell renderers and sorting.'
      }
    ]
  },
  {
    day: 9,
    title: ' Grouping, Master-Detail & Large Data',
    keyConcepts: [
      'Row grouping and aggregation',
      'groupDefaultExpanded',
      'Master-Detail architecture',
      'applyTransactionAsync',
      'suppressRowTransform',
    ],
    tasks: [
      { id: 1, title: 'Group rows by category' },
      { id: 2, title: 'Implement master-detail grid' }
    ],
    notes: [
      {
        title: 'rowData',
        content: 'rowData represents actual data shown in grid rows. It can be updated dynamically.'
      },
      {
        title: 'columnDefs',
        content: 'columnDefs define column structure, header names, cell renderers and sorting.'
      }
    ]
  },
  {
    day: 10,
    title: 'Server Integration & State Management',
    keyConcepts: [
      'Client-side vs server-side row model',
      'Infinite scrolling',
      'Backend pagination, sorting, and filtering',
      'Column and filter state persistence',
      'Grid overlays',
    ],
    tasks: [
      { id: 1, title: 'Connect grid to backend API' },
      { id: 2, title: 'Save and restore grid state' },
      { id: 2, title: 'Implement loading and empty overlays' },
    ],
    notes: [
      {
        title: 'rowData',
        content: 'rowData represents actual data shown in grid rows. It can be updated dynamically.'
      },
      {
        title: 'columnDefs',
        content: 'columnDefs define column structure, header names, cell renderers and sorting.'
      }
    ]
  },

];

