import { AfterViewInit, Component, inject, ViewChild } from '@angular/core';
import { EmployeeService } from '../../employees/employee.service';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';

@Component({
  imports: [
    MatTableModule, 
    MatPaginatorModule,
    MatSortModule
  ],
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList implements AfterViewInit {
  private readonly employeeService = inject(EmployeeService);

  readonly columns = ['name', 'group', 'status'];
  readonly dataSource = new MatTableDataSource(this.employeeService.getEmployees());

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit(): void {
    this.dataSource.sortingDataAccessor = ( employee, column) => {
      switch (column) {
        case 'name':
          return `${employee.firstName} ${employee.lastName}`.toLowerCase();
        case 'group':
          return employee.group.toLowerCase();
        case 'status':
          return employee.status.toLowerCase();
        default:
          return '';
      }
    };

    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
}
