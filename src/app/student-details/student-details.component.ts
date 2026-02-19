// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-student-details',
//   templateUrl: './student-details.component.html',
//   styleUrls: ['./student-details.component.css']
// })
// export class StudentDetailsComponent {

// }
// import { Component, OnInit } from '@angular/core';
// import { StudentService } from '../student.service';
// import * as XLSX from 'xlsx';
// import jsPDF from 'jspdf';
// import autoTable from 'jspdf-autotable';


// @Component({
//   selector: 'app-student-details',
//   templateUrl: './student-details.component.html'
// })
// export class StudentDetailsComponent implements OnInit {

//   students: any[] = [];

//   constructor(private studentService: StudentService) {}

//   ngOnInit() {
//     this.students = this.studentService.getStudents();
//   }

//   deleteStudent(index: number) {
//     this.studentService.deleteStudent(index);
//   }
//   downloadPDF() {
//   const doc = new jsPDF();

//   const rows = this.students.map((s:any) => [
//     s.name,
//     s.class,
//     s.mobile,
//     s.fees
//   ]);

//   autoTable(doc, {
//     head: [['Name', 'Class', 'Mobile', 'Fees']],
//     body: rows
//   });

//   doc.save('students.pdf');
// }

// downloadExcel() {
//   const worksheet = XLSX.utils.json_to_sheet(this.students);
//   const workbook = {
//     Sheets: { Students: worksheet },
//     SheetNames: ['Students']
//   };

//   const buffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
//   const blob = new Blob([buffer], { type: 'application/octet-stream' });

//   saveAs(blob, 'students.xlsx');
// }

// }
// function saveAs(blob: Blob, arg1: string) {
//   throw new Error('Function not implemented.');
// }

import { Component, OnInit } from '@angular/core';
import { StudentService } from '../student.service';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Component({
  selector: 'app-student-details',
  templateUrl: './student-details.component.html',
  styleUrls: ['./student-details.component.css']
})
export class StudentDetailsComponent implements OnInit {

  students: any[] = [];
  filteredStudents: any[] = [];
  selectedClass = 'ALL';

  constructor(private studentService: StudentService) {}

  ngOnInit() {
    this.students = this.studentService.getStudents();
    this.filteredStudents = this.students;
  }

  filterByClass() {
    if (this.selectedClass === 'ALL') {
      this.filteredStudents = this.students;
    } else {
      this.filteredStudents = this.students.filter(
        s => s.class === this.selectedClass
      );
    }
  }

  deleteStudent(index: number) {
    this.studentService.deleteStudent(index);
    this.filteredStudents.splice(index, 1);
  }

  // PDF Download
  downloadPDF() {
    const doc = new jsPDF();

    const rows = this.filteredStudents.map(s => [
      s.name,
      s.class,
      s.mobile,
      s.fees
    ]);

    autoTable(doc, {
      head: [['Name', 'Class', 'Mobile', 'Fees']],
      body: rows
    });

    doc.save('students.pdf');
  }

  // Excel Download (NO ERROR)
  downloadExcel() {
    const worksheet = XLSX.utils.json_to_sheet(this.filteredStudents);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Students');

    XLSX.writeFile(workbook, 'students.xlsx');
  }
}
