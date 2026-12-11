import { formatDate } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { employeeGroups } from '../../employees/employee-data';
import { EmployeeService } from '../../employees/employee.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-add-employee',
  imports: [
    RouterLink, 
    ReactiveFormsModule, 
    MatFormFieldModule, 
    MatInputModule,
    MatAutocompleteModule,
  ],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css',
})
export class AddEmployee {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly employeeService = inject(EmployeeService);
  private readonly snackbar = inject(MatSnackBar);

  get maxBirthDate(): string {
    return formatDate(new Date(), 'yyyy-MM-dd', 'id-ID') + 'T23:59';
  }

  readonly form = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    birthDate: ['', [
      Validators.required,
      (control: AbstractControl) => {
        if (control.value && control.value > this.maxBirthDate) { 
          // Langsung control.value > this.maxBirthDate juga bisa
          // cuma ini biar explisit aja ( kalo ada tanggal baru bandingkan )
          return { invalidDate: true };
        }
        return null;
      }
    ]],
    basicSalary: this.fb.control<number | null>(null, [Validators.required]),
    status: ['', Validators.required],
    group: ['', Validators.required],
    description: ['', Validators.required],
  });

  filteredGroups = employeeGroups;

  filterGroups(value: string): void {
    const search = value.trim().toLowerCase();

    this.filteredGroups = employeeGroups.filter((group) =>
      group.toLowerCase().includes(search)
    );
  }

  save(): void {
    const values = this.form.getRawValue();

    if (this.form.invalid || values.basicSalary === null) {
      this.form.markAllAsTouched();
      return;
    }

    this.employeeService.addEmployee({
      ...values,
      basicSalary: values.basicSalary,
      birthDate: new Date(values.birthDate).toISOString(),
      description: new Date(values.description).toISOString(), // Descnya bertipe datetime (?)
    });

    this.snackbar.open('Success adding employee', '', {
      duration: 4000,
      panelClass: 'notice-create'
    });
    void this.router.navigateByUrl('/employees');
  }
}