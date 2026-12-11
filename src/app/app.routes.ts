import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { EmployeeList } from './pages/employee-list/employee-list';
import { AddEmployee } from './pages/add-employee/add-employee';
import { EmployeeDetail } from './pages/employee-detail/employee-detail';
import { authGuard } from './auth/auth.guard';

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
        component: EmployeeList,
        canActivate: [authGuard]
    },
    {
        path: 'employees/new',
        component: AddEmployee,
        canActivate: [authGuard]
    },
    {
        path: 'employees/:id',
        component: EmployeeDetail,
        canActivate: [authGuard]
    },
];
