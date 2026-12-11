import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import { EmployeeService } from '../../employees/employee.service';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { employeeGroups } from '../../employees/employee-data';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Employee } from '../../employees/employee.model';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  imports: [
    MatTableModule, 
    MatPaginatorModule,
    MatSortModule,
    RouterLink,
  ],
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList implements OnInit, AfterViewInit {
  private readonly employeeService = inject(EmployeeService);
  private readonly Employee = this.employeeService.getEmployees();
  private readonly snackbar = inject(MatSnackBar);
  private readonly route = inject(ActivatedRoute);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  nameFilter = this.route.snapshot.queryParamMap.get('name') ?? '';
  groupFilter = this.route.snapshot.queryParamMap.get('group') ?? '';

  ngOnInit(): void {
    this.applyFilters(this.nameFilter, this.groupFilter);
  }

  readonly groups = employeeGroups;
  readonly columns = ['name', 'group', 'status', 'actions'];
  readonly dataSource = new MatTableDataSource(this.Employee);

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

  applyFilters(name: string, group: string) {
    this.nameFilter = name;
    this.groupFilter = group;

    const searchName = name.trim().toLowerCase();

    this.dataSource.data = this.Employee.filter((employee) => {
      const fullName = `${employee.firstName} ${employee.lastName}`.toLowerCase();
      const matchesName = fullName.includes(searchName);
      const matchesGroup = group === '' || employee.group === group;

      return matchesName && matchesGroup;
    });
  
    this.paginator?.firstPage();
  }

  showAction(action: 'Edit' | 'Delete', employee: Employee ): void {
    const name = `${employee.firstName} ${employee.lastName}`;

    this.snackbar.open(`${action} Selected for ${name}.`, '', {
      duration: 4000,
      panelClass: action === 'Edit' ? 'notice-edit' : 'notice-delete',
    });
  }

  signOut(): void {
    this.auth.signOut();
    void this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
