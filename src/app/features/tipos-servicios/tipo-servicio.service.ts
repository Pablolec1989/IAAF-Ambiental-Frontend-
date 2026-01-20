import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { TipoServicioResponse, TipoServicioRequest } from './interfaces/tipo-servicios.interface';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { PagedList } from '../../shared/interfaces/PagedList-interface';
import { constructQueryParams } from '@shared/functions/constructQueryParams';
import { PaginatedRequest } from '@shared/interfaces/PaginatedRequest-interface';

@Injectable({
  providedIn: 'root'
})
export class TipoServicioService {

  private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  //GET BY ID
  getTipoServicioById(id: string): Observable<TipoServicioResponse> {
    return this.httpClient
      .get<TipoServicioResponse>(`${this.apiUrl}/tipo-servicios/${id}`);
  }

  //GET PAGINATED
  getSearchPaginated(request: PaginatedRequest)
    : Observable<PagedList<TipoServicioResponse>> {

    let queryParams = constructQueryParams(request);

    return this.httpClient
      .get<PagedList<TipoServicioResponse>>(`${this.apiUrl}/tipo-servicios`, {
        params: queryParams
      });
    }

  //POST
  postTipoServicio(tipoServicioRequest: TipoServicioRequest): Observable<TipoServicioResponse> {
    return this.httpClient
      .post<TipoServicioResponse>(`${this.apiUrl}/tipo-servicios`, tipoServicioRequest);
  }

  //PUT
  putTipoServicio(id: string, tipoServicioRequest: TipoServicioRequest): Observable<TipoServicioResponse> {
    return this.httpClient
      .put<TipoServicioResponse>(`${this.apiUrl}/tipo-servicios/${id}`, tipoServicioRequest);
  }


  //DELETE
  deleteTipoServicio(id: string): Observable<void> {
    return this.httpClient
      .delete<void>(`${this.apiUrl}/tipo-servicios/${id}`);
  }


}
