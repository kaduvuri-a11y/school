import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AuthGuard } from './auth.guard';
import { StudentRegisterComponent } from './student-register/student-register.component';
import { StudentDetailsComponent } from './student-details/student-details.component';
import { StudentFeesComponent } from './student-fees/student-fees.component';
import { StaffRegisterComponent } from './staff-register/staff-register.component';
import { StaffSalariesComponent } from './staff-salaries/staff-salaries.component';

const routes: Routes = [
   { path: 'login', component: LoginComponent },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'student-register', component: StudentRegisterComponent },
      { path: 'student-details', component: StudentDetailsComponent },
      { path: 'student-fees', component: StudentFeesComponent },
      { path: 'staff-register', component: StaffRegisterComponent },
      { path: 'staff-salaries', component: StaffSalariesComponent }
    ]
  },

  { path: '', redirectTo: 'login', pathMatch: 'full' }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
