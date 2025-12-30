import { Component, inject, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { TestService } from './services/Test.Service';
import { UserService } from './services/Users.Service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('my-host');

  testService = inject(TestService);

  userService = inject(UserService);
 
  text = signal('Loading users...');
 
   ngOnInit() {
    this.testService.fetchTestFromBff().subscribe({
      next: (result) => {
        this.text.set(result);
      },
      error: (err) => {
        console.error(err);
        this.text.set('Error loading users');
      },
    });
    this.userService.fetchTestFromBff().subscribe({
      next: (result) => {
        this.text.set(result);
      },
      error: (err) => {
        console.error(err);
        this.text.set('Error loading users');
      },
    });
  }
}
