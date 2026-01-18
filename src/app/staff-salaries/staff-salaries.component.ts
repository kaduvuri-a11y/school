// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-staff-salaries',
//   templateUrl: './staff-salaries.component.html',
//   styleUrls: ['./staff-salaries.component.css']
// })
// export class StaffSalariesComponent {

// }
import { Component, OnInit } from '@angular/core';
import jsPDF from 'jspdf';


@Component({
  selector: 'app-staff-salaries',
  templateUrl: './staff-salaries.component.html',
  styleUrls: ['./staff-salaries.component.css']

})
export class StaffSalariesComponent implements OnInit {

  staff: any[] = [];

  ngOnInit() {
    const data = localStorage.getItem('staff');
    if (data) {
      this.staff = JSON.parse(data);

      // default values
      this.staff.forEach(s => {
        s.paidAmount = s.paidAmount || 0;
        s.status = s.status || 'NOT PAID';
        s.reason = s.reason || '';
      });
    }
  }

  saveSalary(index: number) {
    localStorage.setItem('staff', JSON.stringify(this.staff));
    alert('Salary Updated');
  }

  downloadReceipt(staff: any) {
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text('EVAREST  SCHOOL - Mulugundam', 20, 20);

  doc.setFontSize(12);
  doc.text('Staff Salary Receipt', 20, 30);

  doc.line(20, 32, 190, 32);

  doc.text(`Staff Name       : ${staff.name}`, 20, 45);
  doc.text(`Subject          : ${staff.subject}`, 20, 55);
  doc.text(`Qualification    : ${staff.qualification}`, 20, 65);

  doc.text(`Total Salary     : ₹ ${staff.salary}`, 20, 80);
  doc.text(`Paid Amount      : ₹ ${staff.paidAmount}`, 20, 90);

  const pending = staff.salary - staff.paidAmount;
  doc.text(`Pending Amount   : ₹ ${pending}`, 20, 100);

  doc.text(`Status           : ${staff.status}`, 20, 110);
  doc.text(`Reason           : ${staff.reason || 'N/A'}`, 20, 120);

  doc.line(20, 140, 190, 140);

  doc.text('Head Master Signature', 20, 160);
  doc.text('Date: ' + new Date().toLocaleDateString(), 140, 160);

  doc.save(`${staff.name}-salary-receipt.pdf`);
}

}
