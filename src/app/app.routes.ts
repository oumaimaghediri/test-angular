import { Routes } from '@angular/router';
import { JardinOumaimaListComponent } from './pages/jardin_Oumaima-list/jardin_Oumaima-list.component';
import { JardinOumaimaFormComponent } from './pages/jardin_Oumaima-form/jardin_Oumaima-form.component';

export const routes: Routes = [
  { path: '', component: JardinOumaimaListComponent },
{ path: 'add', component: JardinOumaimaFormComponent },
{ path: 'update/:id', component: JardinOumaimaFormComponent },
];
