import { Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

type InputTypes = "text" | "password"

@Component({
  selector: 'app-login-primary-input',
  imports: [ReactiveFormsModule],
  templateUrl: './login-primary-input.html',
  styleUrl: './login-primary-input.scss',
})
export class LoginPrimaryInput {
  @Input() type: InputTypes = "text";
  @Input() placeholder: string = "";
  @Input() control!: FormControl;
  @Input() label: string = "";
  @Input() inputId: string = "";
}
