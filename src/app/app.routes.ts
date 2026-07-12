import { Routes } from '@angular/router';
import { Item1Component } from './items/item1/item1.component';
import { Item2Component } from './items/item2/item2.component';
import { Item3Component } from './items/item3/item3.component';
import { Item4Component } from './items/item4/item4.component';
import { Item5Component } from './items/item5/item5.component';

export const routes: Routes = [
  { path: '', redirectTo: '/item1', pathMatch: 'full' },
  { path: 'item1', component: Item1Component },
  { path: 'item2', component: Item2Component },
  { path: 'item3', component: Item3Component },
  { path: 'item4', component: Item4Component },
  { path: 'item5', component: Item5Component }
];
