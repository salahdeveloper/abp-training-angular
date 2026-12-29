import { Component, OnInit, signal } from '@angular/core';
import { CategoriesService, CategoryDto } from '../../../proxy/categories';
import { PagedAndSortedResultRequestDto } from '@abp/ng.core';

@Component({
  selector: 'app-list-categories',
  imports: [],
  templateUrl: './list-categories.html',
  styleUrl: './list-categories.scss',
})
export class ListCategories implements OnInit {
  readonly categories = signal<CategoryDto[]>([]);
  input: PagedAndSortedResultRequestDto = { maxResultCount: 10, sorting: '', skipCount: 0 }

  constructor(private readonly categoriesService: CategoriesService, ) {
  }

  ngOnInit(): void {
    this.categoriesService.getList(this.input).subscribe((result) => {
      this.categories.set(result.items ?? []);
    })
  }
}
