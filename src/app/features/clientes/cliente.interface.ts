export interface ClienteResponse {
  id: string;
  nombre: string;
  direccion: string;
  contacto: string;
}

export interface ClienteRequestDTO {

  nombre: string;
  direccion: string;
  contacto: string;

}