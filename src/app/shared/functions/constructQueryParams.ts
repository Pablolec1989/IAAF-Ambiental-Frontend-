import { HttpParams } from "@angular/common/http";

export function constructQueryParams(obj: any): HttpParams {

  let queryParams = new HttpParams();

  for (let propiedad in obj) {

    if (obj.hasOwnProperty(propiedad)) {
      queryParams = queryParams.append(propiedad, obj[propiedad]);
    }
  }

  return queryParams;
}