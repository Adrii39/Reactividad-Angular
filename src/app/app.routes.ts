import { Routes } from '@angular/router';
import { ParentComponent } from './parent/parent.component';
import { ChildComponent } from './child/child.component';

export const routes: Routes = [
  { path: '', redirectTo: '/parent', pathMatch: 'full' }, // redirige al padre
  { path: 'parent', component: ParentComponent },
  { path: 'child', component: ChildComponent }
];
