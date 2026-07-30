import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
FormBuilder,
FormGroup,
ReactiveFormsModule,
Validators
} from '@angular/forms';

import { Router } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
selector: 'app-login',
standalone: true,
imports: [
CommonModule,
ReactiveFormsModule,
MatCardModule,
MatButtonModule,
MatInputModule,
MatFormFieldModule,
MatCheckboxModule
],
templateUrl: './login.html',
styleUrl: './login.css'
})
export class Login {

loginForm: FormGroup;

loading=false;

constructor(
private fb:FormBuilder,
private router:Router
){

this.loginForm=this.fb.group({

email:[
'',
[
Validators.required,
Validators.email
]
],

password:[
'',
[
Validators.required,
Validators.minLength(6)
]
],

remember:[false]

});

}

login(){

if(this.loginForm.invalid){

this.loginForm.markAllAsTouched();

return;

}

console.log(this.loginForm.value);

// Backend call in next step

this.router.navigate(['/dashboard']);

}

}