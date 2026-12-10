import { Injectable } from "@angular/core";
import { createEmployees } from "./employee-data";
import { Employee } from "./employee.model";

@Injectable({ providedIn: 'root' })
export class EmployeeService {
    private readonly storageKey = 'employee-management.employees';

    getEmployees(): Employee[] {
        const saved = localStorage.getItem(this.storageKey);

        if (saved !== null) {
            return JSON.parse(saved);
        }

        const employees = createEmployees();
        localStorage.setItem(this.storageKey, JSON.stringify(employees));
        return employees;
    }
}