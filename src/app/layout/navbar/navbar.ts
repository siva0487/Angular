import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
selector:'app-navbar',
standalone:true,
imports:[
MatButtonModule
],
templateUrl:'./navbar.html',
styleUrl:'./navbar.css'
})
export class Navbar{}