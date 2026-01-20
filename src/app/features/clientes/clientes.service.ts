import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { environment } from 'src/environments/environment';
import { ClienteResponse } from './cliente.interface';
import { PagedList } from '../../shared/interfaces/PagedList-interface';
import { HttpClient } from '@angular/common/http';
import { constructQueryParams } from '@shared/functions/constructQueryParams';
import { PaginatedRequest } from '@shared/interfaces/PaginatedRequest-interface';

@Injectable({
  providedIn: 'root'
})
export class ClientesService {

  private httpClient = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;


  //GET PAGINATED
  getSearchPaginated(request: PaginatedRequest)
    : Observable<PagedList<ClienteResponse>> {

    let queryParams = constructQueryParams(request);

    return this.httpClient
      .get<PagedList<ClienteResponse>>(`${this.apiUrl}/clientes`, {
        params: queryParams
      });
  }

    //DELETE
  deleteCliente(id: string): Observable<void> {
    return this.httpClient
      .delete<void>(`${this.apiUrl}/clientes/${id}`);
  }

}
