import { inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PaginationService {

  private activatedRoute = inject(ActivatedRoute);

  currentPage = toSignal(
    this.activatedRoute.queryParamMap
      .pipe(
        map(params => (params.get('page') ? +params.get('page')! : 1)),
        map(page => (isNaN(page) ? 1 : page)),
    ),
    {
      initialValue: 1,
    }
  );

  pageSize = toSignal(
    this.activatedRoute.queryParamMap
      .pipe(
        map(params => (params.get('pageSize') ? +params.get('pageSize')! : 10)),
        map(pageSize => (isNaN(pageSize) ? 10 : pageSize)),
    ),
    {
      initialValue: 10,
    }
  )


}