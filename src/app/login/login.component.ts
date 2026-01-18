// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-login',
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.css']
// })
// export class LoginComponent {

// }
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']

})
export class LoginComponent {

  username = '';
  password = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  login() {

    // temporary username & password
    if (this.username === 'RAMU' && this.password === '12345') {

      this.auth.login('school-token-123'); // token save
      this.router.navigate(['/dashboard']); // dashboard ki vellali

    } else {
      alert('Wrong username or password');
    }
  }
}
