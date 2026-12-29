import { Component, OnInit, signal } from '@angular/core';
import { ProductDto, ProductsService } from '../../../proxy/products';
import { PagedAndSortedResultRequestDto } from '@abp/ng.core';

@Component({
  selector: 'app-list-products',
  imports: [],
  templateUrl: './list-products.html',
  styleUrl: './list-products.scss',
})
export class ListProducts implements OnInit{

  readonly products = signal<ProductDto[]>([]);
  input: PagedAndSortedResultRequestDto = {maxResultCount:10,sorting:'',skipCount:0}

  constructor(private readonly productService: ProductsService){

  }
  ngOnInit(): void {
    this.productService.getList(this.input).subscribe((result)=>{
      this.products.set(result.items ?? []);
    })
  }

}
