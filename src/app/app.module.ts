import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { FormsModule } from '@angular/forms';
import { DashboardComponent } from './dashboard/dashboard.component';
import { StudentRegisterComponent } from './student-register/student-register.component';
import { StudentDetailsComponent } from './student-details/student-details.component';
import { StudentFeesComponent } from './student-fees/student-fees.component';
import { StaffRegisterComponent } from './staff-register/staff-register.component';
import { StaffSalariesComponent } from './staff-salaries/staff-salaries.component';
import { FooterComponent } from './footer/footer.component';



@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    StudentRegisterComponent,
    StudentDetailsComponent,
    StudentFeesComponent,
    StaffRegisterComponent,
    StaffSalariesComponent,
    FooterComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
