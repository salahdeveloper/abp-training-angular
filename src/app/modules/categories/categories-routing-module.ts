import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListCategories } from './list-categories/list-categories';
import { authGuard } from '@abp/ng.core';

const routes: Routes = [
  {
    path:'',
    pathMatch: 'full',
    component: ListCategories,
    canActivate: [authGuard]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CategoriesRoutingModule { }
