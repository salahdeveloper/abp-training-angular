import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListProducts } from './list-products/list-products';
import { AddProduct } from './add-product/add-product';
import { permissionGuard } from '@abp/ng.core';

const routes: Routes = [
  {
    path: 'add',
    pathMatch:'full',
    component: AddProduct,
    canActivate: [permissionGuard],
    data: {
      requiredPolicy: 'Demo1.Products.CreateEdit'
    }
  },
  {
    path:'',
    pathMatch: 'full',
    component: ListProducts,
     canActivate: [permissionGuard],
    data: {
      requiredPolicy: 'Demo1.Products.List'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductsRoutingModule { }
