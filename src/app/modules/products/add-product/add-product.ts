import { Component } from '@angular/core';
import { ProductsService } from '../../../proxy/products';
import { CategoriesService } from '../../../proxy/categories';
import { Router } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-product',
  imports: [ReactiveFormsModule],
  templateUrl: './add-product.html',
  styleUrl: './add-product.scss',
})
export class AddProduct {
  productForm : FormGroup = new FormGroup({});

  constructor(
    private readonly productsService: ProductsService,
    private readonly categoriesService: CategoriesService,
    private router: Router,
    private fb: FormBuilder
  ) { 
    this.buildForm();
  }

  buildForm(){
    this.productForm = this.fb.group({
      nameAr: new FormControl('',[Validators.required, Validators.maxLength(300)]),
      nameEn: new FormControl('',[Validators.required, Validators.maxLength(300)]),
      descriptionAr: new FormControl('',[Validators.required, Validators.maxLength(1000)]),
      descriptionEn: new FormControl('',[Validators.required, Validators.maxLength(1000)]),
      categoryId: new FormControl(null, [Validators.required])
    });
  }

}
