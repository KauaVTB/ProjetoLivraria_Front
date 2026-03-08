import { Component } from '@angular/core';
import { DefautLoginLayout } from '../../components/defaut-login-layout/defaut-login-layout';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginPrimaryInput } from '../../components/login-primary-input/login-primary-input';
import { Router } from '@angular/router';
import { LoginService } from '../../services/loginService';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [DefautLoginLayout , ReactiveFormsModule, LoginPrimaryInput],
  providers: [LoginService],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  
})

export class Login {
  usernameLabel = 'Usuario';
  passwordLabel = 'Senha';

  loginForm !: FormGroup;


  constructor(private router: Router, private loginService: LoginService, private toastService: ToastrService){
    this.loginForm = new FormGroup({
      username: new FormControl('' ,[Validators.required]),
      password: new FormControl('' , [Validators.required, Validators.minLength(5)])
    })
  }

  submit(){
    this.loginService
      .login(this.loginForm.value.username, this.loginForm.value.password)
      .subscribe({
        next: () => this.toastService.success("Login realizado com sucesso"),
        error: () => this.toastService.error("Falha ao realizar login"),
      });
  }

  navigate(){
    //this.router.navigate("/signup")
  }
}
