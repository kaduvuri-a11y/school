// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class StudentService {

//   constructor() { }
// }
// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class StudentService {
//   deleteStudent(index: number) {
//     throw new Error('Method not implemented.');
//   }

//   students: any[] = [];

//   addStudent(student: any) {
//     // feesPaid default false
//     student.feesPaid = false;
//     this.students.push(student);
//   }

//   getStudents() {
//     return this.students;
//   }

//   toggleFees(index: number) {
//     this.students[index].feesPaid = !this.students[index].feesPaid;
//   }
// }
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  toggleFees: any;
  addStudent(student: any) {
    this.students.push(student);
    localStorage.setItem('students', JSON.stringify(this.students));
  }
  // deleteStudent(index: number) {
  //   throw new Error('Method not implemented.');
  // }
  deleteStudent(index: number) {
  this.students.splice(index, 1);

  // localStorage update cheyyali
  localStorage.setItem('students', JSON.stringify(this.students));
}


  students: any[] = [];

  constructor() {
    const data = localStorage.getItem('students');
    if (data) {
      this.students = JSON.parse(data);
    }
  }

  getStudents() {
    return this.students;
  }

  updateTodayPayment(index: number, todayPaid: number) {
    this.students[index].paidAmount += todayPaid;
    this.students[index].balanceAmount =
      this.students[index].totalFees - this.students[index].paidAmount;

    localStorage.setItem('students', JSON.stringify(this.students));
    this.students[index].totalFees = Number(this.students[index].totalFees);
this.students[index].paidAmount = Number(this.students[index].paidAmount);
this.students[index].balanceAmount = this.students[index].totalFees - this.students[index].paidAmount;

  }
}
