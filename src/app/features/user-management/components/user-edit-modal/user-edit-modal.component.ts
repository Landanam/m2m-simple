import { Component, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '../../../../shared/models';
import { UserService } from '../../services';

@Component({
  selector: 'app-user-edit-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './user-edit-modal.component.html',
  styleUrl: './user-edit-modal.component.scss'
})
export class UserEditModalComponent {
  private readonly fb = inject(FormBuilder);
  private readonly userService = inject(UserService);

  user = input.required<User>();
  close = output<void>();
  saved = output<User>();

  protected readonly form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  ngOnInit() {
    const user = this.user();
    this.form.patchValue({
      firstName: user.firstName,
      lastName: user.lastName,
      username: user.username,
      password: user.password
    });
  }

  save() {
    if (this.form.valid) {
      const formValue = this.form.value as Partial<User>;
      this.userService.updateUser(this.user().id, formValue).subscribe((updatedUser: User) => {
        this.saved.emit(updatedUser);
        this.close.emit();
      });
    }
  }
}