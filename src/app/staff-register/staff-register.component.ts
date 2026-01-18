// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-staff-register',
//   templateUrl: './staff-register.component.html',
//   styleUrls: ['./staff-register.component.css']
// })
// export class StaffRegisterComponent {

// }
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-staff-register',
  templateUrl: './staff-register.component.html',
    styleUrls: ['./staff-register.component.css']

})
export class StaffRegisterComponent implements OnInit {

  name = '';
  phone = '';
  subject = '';
  qualification = '';
  salary: number | null = null;
  account = '';
  ifsc = '';
  branch = '';

  staffList: any[] = [];

  ngOnInit() {
    const data = localStorage.getItem('staff');
    if (data) {
      this.staffList = JSON.parse(data);
    }
  }

  registerStaff() {
    const staff = {
      name: this.name,
      phone: this.phone,
      subject: this.subject,
      qualification: this.qualification,
      salary: this.salary,
      account: this.account,
      ifsc: this.ifsc,
      branch: this.branch
    };

    this.staffList.push(staff);
    localStorage.setItem('staff', JSON.stringify(this.staffList));

    alert('Staff Registered');

    // clear form
    this.name = '';
    this.phone = '';
    this.subject = '';
    this.qualification = '';
    this.salary = null;
    this.account = '';
    this.ifsc = '';
    this.branch = '';
  }

  deleteStaff(index: number) {
    this.staffList.splice(index, 1);
    localStorage.setItem('staff', JSON.stringify(this.staffList));
  }
}
