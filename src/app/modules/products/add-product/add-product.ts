import { Component, OnInit, signal } from '@angular/core';
import { ProductsService } from '../../../proxy/products';
import { CategoriesService, CategoryDto } from '../../../proxy/categories';
import { Router } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-product',
  imports: [ReactiveFormsModule],
  templateUrl: './add-product.html',
  styleUrl: './add-product.scss',
})
export class AddProduct implements OnInit {
  productForm: FormGroup = new FormGroup({});
  categories = signal<CategoryDto[]| undefined>([]) ;
  constructor(
    private readonly productsService: ProductsService,
    private readonly categoriesService: CategoriesService,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.buildForm();
  }
  ngOnInit(): void {
     this.categoriesService.getList({maxResultCount:100,sorting:'',skipCount:0}).subscribe((result)=>{
      this.categories.set(result.items);
    })
  }

  buildForm() {
    this.productForm = this.fb.group({
      nameAr: new FormControl('', [Validators.required, Validators.maxLength(300)]),
      nameEn: new FormControl('', [Validators.required, Validators.maxLength(300)]),
      descriptionAr: new FormControl('', [Validators.required, Validators.maxLength(1000)]),
      descriptionEn: new FormControl('', [Validators.required, Validators.maxLength(1000)]),
      categoryId: new FormControl(null, [Validators.required])
    });
  }

  onSubmit() {
    if(this.productForm.invalid){
      return;
    }
    this.productsService.createProduct(this.productForm.value).subscribe(()=>{
      this.router.navigate(['/products']);
    })
  }

  back() {
    this.router.navigate(['/products']);
  }

}
