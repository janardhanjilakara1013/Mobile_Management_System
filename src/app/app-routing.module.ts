import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddMobileComponent } from './add-mobile/add-mobile.component';
import { MobileListComponent } from './mobile-list/mobile-list.component';

const routes: Routes = [
  { path: '', component: AddMobileComponent },
  { path: 'list', component: MobileListComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
