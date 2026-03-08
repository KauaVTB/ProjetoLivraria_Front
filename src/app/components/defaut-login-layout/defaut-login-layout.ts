import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-defaut-login-layout',
  imports: [FormsModule],
  templateUrl: './defaut-login-layout.html',
  styleUrl: './defaut-login-layout.scss',
})
export class DefautLoginLayout {
  @Input() title: string = '';
  @Input() primaryBtnText: string = '';
  @Input() secondaryBtnText: string = '';
  @Output() onSubmit = new EventEmitter<void>();
  @Output() onNavigate = new EventEmitter<void>();
  @Input() disablePrimaryBtn: boolean = true;

  submit() {
    this.onSubmit.emit();
  }
  navigate() {
    this.onNavigate.emit();
  }
}
