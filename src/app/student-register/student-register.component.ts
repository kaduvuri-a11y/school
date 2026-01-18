// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-student-register',
//   templateUrl: './student-register.component.html',
//   styleUrls: ['./student-register.component.css']
// })
// export class StudentRegisterComponent {

// }
// import { Component } from '@angular/core';
// import { StudentService } from '../student.service';

// @Component({
//   selector: 'app-student-register',
//   templateUrl: './student-register.component.html',
//   styleUrls: ['./student-register.component.css']
// })
// export class StudentRegisterComponent {
  




//   // 🔹 THESE NAMES MUST MATCH HTML
//   studentName = '';
//   studentClass = '';
//   mobile = '';
//   fees = '';

//   students: any[] = [];   // 🔹 required for *ngFor

//   constructor(private studentService: StudentService) {}

//   saveStudent() {

//     const student = {
//       name: this.studentName,
//       class: this.studentClass,
//       mobile: this.mobile,
//       fees: this.fees
//     };

//     this.studentService.addStudent(student);

//     // update local list (for same page display)
//     this.students = this.studentService.getStudents();

//     // clear form
//     this.studentName = '';
//     this.studentClass = '';
//     this.mobile = '';
//     this.fees = '';

//     alert('Student Registered');
//   }

//   // ngOnInit() {
//   //   this.students = this.studentService.getStudents();
//   // }
//   ngOnInit() {
//   const data = localStorage.getItem('students');
//   if (data) {
//     this.students = JSON.parse(data);
//   }
// }
// saveStudent() {
//   const student = {
//     name: this.studentName,
//     class: this.studentClass,
//     mobile: this.mobile,
//     fees: this.fees
//   };

//   this.students.push(student);

//   // localStorage lo save
//   localStorage.setItem('students', JSON.stringify(this.students));

//   // inputs clear
//   this.studentName = '';
//   this.studentClass = '';
//   this.mobile = '';
//   this.fees = '';
// }

// }
// import { Component, OnInit } from '@angular/core';
// import { StudentService } from '../student.service';


// @Component({
//   selector: 'app-student-register',
//   templateUrl: './student-register.component.html',
//   styleUrls: ['./student-register.component.css']
// })
// export class StudentRegisterComponent implements OnInit {

//   studentName = '';
//   studentClass = '';
//   mobile = '';
//   fees = '';

//   students: any[] = [];

//   constructor(private studentService: StudentService) {}

//   ngOnInit() {
//     // page load ayinappudu data fetch
//     this.students = this.studentService.getStudents();
//   }

//   saveStudent() {
//     if (!this.studentName || !this.studentClass || !this.mobile || !this.fees) {
//       alert('All fields required');
//       return;
//     }

//     const student = {
//       name: this.studentName,
//       class: this.studentClass,
//       mobile: this.mobile,
//       fees: this.fees
//     };

//     // service lo add
//     this.studentService.addStudent(student);

//     // refresh list
//     this.students = this.studentService.getStudents();

//     // clear form
//     this.studentName = '';
//     this.studentClass = '';
//     this.mobile = '';
//     this.fees = '';

//     alert('Student Registered');
//   }
// }
import { Component, OnInit } from '@angular/core';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-student-register',
  templateUrl: './student-register.component.html',
  styleUrls: ['./student-register.component.css']
})
export class StudentRegisterComponent implements OnInit {

  studentName = '';
  studentClass = '';
  mobile = '';
  fees = ''; // input as string initially

  students: any[] = [];

  constructor(private studentService: StudentService) {}

  ngOnInit() {
    // fetch existing students on page load
    this.students = this.studentService.getStudents();
  }

  saveStudent() {
    if (!this.studentName || !this.studentClass || !this.mobile || !this.fees) {
      alert('All fields required');
      return;
    }

    // ✅ convert fees to number
    const totalFees = Number(this.fees);

    if (isNaN(totalFees) || totalFees <= 0) {
      alert('Enter a valid numeric Total Fees');
      return;
    }

    const student = {
      name: this.studentName,
      class: this.studentClass,
      mobile: this.mobile,
      totalFees: totalFees,       // store as number
      paidAmount: 0,              // initially 0
      balanceAmount: totalFees     // initially equal to total fees
    };

    // add to service
    this.studentService.addStudent(student);

    // refresh list
    this.students = this.studentService.getStudents();

    // clear inputs
    this.studentName = '';
    this.studentClass = '';
    this.mobile = '';
    this.fees = '';

    alert('Student Registered');
  }
}
