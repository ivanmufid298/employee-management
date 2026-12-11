import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EmployeeService } from '../../employees/employee.service';
import { DatePipe, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-employee-detail',
  imports: [
    DatePipe, 
    DecimalPipe, 
    RouterLink],
  templateUrl: './employee-detail.html',
  styleUrl: './employee-detail.css',
})
export class EmployeeDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly employeeService = inject(EmployeeService);

  private readonly id = Number(this.route.snapshot.paramMap.get('id'));

  readonly employee = this.employeeService
    .getEmployees()
    .find((employee) => employee.id === this.id);
}