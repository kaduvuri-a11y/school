// import { Component } from '@angular/core';
// import { Router } from '@angular/router';
// import { AuthService } from '../auth.service';

// @Component({
//   selector: 'app-dashboard',
//   templateUrl: './dashboard.component.html',
//   styleUrls: ['./dashboard.component.css']
// })
// export class DashboardComponent {
// auth: any;
//   router: any;
// // logout() {
// //   this.auth.logout();
// //   this.router.navigate(['/login']);
// // }

//   logout() {
//   console.log('Logout clicked');
//   this.auth.logout();
//   this.router.navigate(['/login']);
// }

// }
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  // Inject services via constructor
  constructor(private auth: AuthService, private router: Router) { }

  logout() {
    console.log('Logout clicked');
    this.auth.logout();            // Call the actual AuthService logout method
    this.router.navigate(['/login']); // Navigate to login page
  }
}
