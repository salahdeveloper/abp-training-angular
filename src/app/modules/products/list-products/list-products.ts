import { Component, OnInit, signal } from '@angular/core';
import { GetProductListDto, ProductDto, ProductsService } from '../../../proxy/products';
import { ListService, PagedAndSortedResultRequestDto, PagedResultDto, PermissionService } from '@abp/ng.core';
import { Router } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CategoriesService, CategoryDto } from '../../../proxy/categories';
import { Observable } from 'rxjs';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list-products',
  imports: [ReactiveFormsModule, NgxDatatableModule,CommonModule],
  templateUrl: './list-products.html',
  styleUrl: './list-products.scss',
  providers: [ListService]
})
export class ListProducts implements OnInit {

  readonly products = signal<ProductDto[]>([]);
  readonly searchForm: FormGroup = this.formBuilder.group({
    filter: new FormControl(''),
    categoryId: new FormControl(null)
  });

  readonly categories = signal<CategoryDto[]>([]);
  products$ = this.list.hookToQuery(query => 
    this.productService.getList({...query, ...this.searchForm.value})
  );

  canCreate:boolean = false;

  constructor(private readonly productService: ProductsService,
    private readonly categoriesService: CategoriesService,
    private readonly router: Router,
    private readonly formBuilder: FormBuilder,
    public readonly list: ListService<GetProductListDto>,
    private permissionService: PermissionService
  ) {
  }
  ngOnInit(): void {
    this.getCategoriesLookup();
    this.searchProducts();

    this.canCreate = this.permissionService.getGrantedPolicy('Demo1.Products.CreateEdit');
  }

  getCategoriesLookup() {
    this.categoriesService.getList({ maxResultCount: 100, sorting: '', skipCount: 0 }).subscribe((result) => {
      this.categories.set(result.items ?? []);
    })
  }

  goToAddProduct() {
    this.router.navigate(['/products/add']);
  }

  searchProducts() {
    this.list.page = 0;
    this.list.get();
  }
}
