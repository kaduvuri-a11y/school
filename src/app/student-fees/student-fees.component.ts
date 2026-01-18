// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-student-fees',
//   templateUrl: './student-fees.component.html',
//   styleUrls: ['./student-fees.component.css']
// })
// export class StudentFeesComponent {

// }
// import { Component, OnInit } from '@angular/core';
// import { StudentService } from '../student.service';

// @Component({
//   selector: 'app-student-fees',
//   templateUrl: './student-fees.component.html'
// })
// export class StudentFeesComponent implements OnInit {

//   students: any[] = [];
//   selectedClass = '';

//   constructor(private studentService: StudentService) {}

//   ngOnInit() {
//     this.students = this.studentService.getStudents();
//   }

//   get filteredStudents() {
//     return this.students.filter(
//       s => s.class === this.selectedClass
//     );
//   }

//   toggleFees(index: number) {
//     this.studentService.toggleFees(index);
//   }
// }
// import { Component, OnInit } from '@angular/core';
// import { StudentService } from '../student.service';
// import jsPDF from 'jspdf';

// @Component({
//   selector: 'app-student-fees',
//   templateUrl: './student-fees.component.html',
//   styleUrls: ['./student-fees.component.css']
// })
// export class StudentFeesComponent implements OnInit {

//   students: any[] = [];

//   constructor(private studentService: StudentService) {}

//   ngOnInit() {
//     this.students = this.studentService.getStudents();
//   }

//   payFees(i: number) {
//     // const todayPaid = this.students[i].todayPaid || 0;
//     const todayPaid = Number(this.students[i].todayPaid || 0); // ✅ convert to number


//     if (todayPaid <= 0) {
//       alert('Enter Today Paid Amount');
//       return;
//     }

//     this.studentService.updateTodayPayment(i, todayPaid);

//     // clear today input
//     this.students[i].todayPaid = 0;

//     alert('Payment Saved');
//   }

//   downloadReceipt(s: any) {
//     const doc = new jsPDF();

//     doc.text('Fees Receipt', 20, 20);
//     doc.text(`Name: ${s.name}`, 20, 40);
//     doc.text(`Class: ${s.class}`, 20, 50);
//     doc.text(`Total Fees: ₹${s.totalFees}`, 20, 60);
//     doc.text(`Total Paid: ₹${s.paidAmount}`, 20, 70);
//     doc.text(`Balance: ₹${s.balanceAmount}`, 20, 80);
//     doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 90);

//     doc.save(`${s.name}_receipt.pdf`);
//   }
// }
import { Component, OnInit } from '@angular/core';
import { StudentService } from '../student.service';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-student-fees',
  templateUrl: './student-fees.component.html',
  styleUrls: ['./student-fees.component.css']
})
export class StudentFeesComponent implements OnInit {

  students: any[] = [];

  constructor(private studentService: StudentService) {}

  ngOnInit() {
    // load students from service
    this.students = this.studentService.getStudents();
  }

  payFees(i: number) {
    // ✅ convert todayPaid to number
    const todayPaid = Number(this.students[i].todayPaid || 0);

    if (todayPaid <= 0) {
      alert('Enter Today Paid Amount');
      return;
    }

    // ✅ update paidAmount and balanceAmount
    this.students[i].paidAmount = Number(this.students[i].paidAmount || 0) + todayPaid;
    this.students[i].balanceAmount = Number(this.students[i].totalFees || 0) - this.students[i].paidAmount;

    // save to localStorage
    localStorage.setItem('students', JSON.stringify(this.students));

    // clear input
    this.students[i].todayPaid = 0;

    alert('Payment Saved');
  }

  downloadReceipt(s: any) {
    const doc = new jsPDF();

    doc.text('Fees Receipt', 20, 20);
    doc.text(`Name: ${s.name}`, 20, 40);
    doc.text(`Class: ${s.class}`, 20, 50);
    doc.text(`Total Fees: ₹${Number(s.totalFees)}`, 20, 60);
    doc.text(`Total Paid: ₹${Number(s.paidAmount)}`, 20, 70);
    doc.text(`Balance: ₹${Number(s.balanceAmount)}`, 20, 80);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 90);

    doc.save(`${s.name}_receipt.pdf`);
  }
}
