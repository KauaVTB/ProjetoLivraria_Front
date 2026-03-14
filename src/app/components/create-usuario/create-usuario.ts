import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsuarioService } from '../../services/usuario-service';

@Component({
  selector: 'app-create-usuario',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-usuario.html',
  styleUrl: './create-usuario.scss',
})
export class CreateUsuario {
  @Input() mode: 'create' | 'update' = 'create';
  @Output() close = new EventEmitter<void>();
  @Output() created = new EventEmitter<void>();

  loading = false;
  error = '';

  form!: FormGroup;

  roles: Array<'ADMIN' | 'USER'> = ['ADMIN', 'USER'];

  constructor(private fb: FormBuilder, private usuarioService: UsuarioService) {
    this.form = this.fb.group({
      login: ['', Validators.required],
      password: ['', Validators.required],
      role: ['USER', Validators.required],
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = {
      login: this.form.value.login as string,
      password: this.form.value.password as string,
      role: this.form.value.role as 'ADMIN' | 'USER',
    };

    this.loading = true;
    this.error = '';

    this.usuarioService.create(payload).subscribe({
      next: () => {
        this.loading = false;
        this.created.emit();
        this.close.emit();
      },
      error: () => {
        this.error = 'Erro ao criar usuário';
        this.loading = false;
      },
    });
  }

  closeModal(): void {
    this.close.emit();
  }
}
