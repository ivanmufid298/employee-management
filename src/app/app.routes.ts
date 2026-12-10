import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { EmployeeList } from './pages/employee-list/employee-list';
import { AddEmployee } from './pages/add-employee/add-employee';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'employees',
        component: EmployeeList
    },
    {
        path: 'employees/new',
        component: AddEmployee
    }
];
