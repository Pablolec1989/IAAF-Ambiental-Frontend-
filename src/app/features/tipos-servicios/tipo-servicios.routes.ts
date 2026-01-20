import { Routes } from "@angular/router";
import { TipoServiciosListComponent } from "./components/tipo-servicios-list/tipo-servicios-list.component";
import { TipoServiciosPageComponent } from "./pages/tipo-servicios-page/tipo-servicios-page.component";
import { TipoServiciosFormComponent } from "./components/tipo-servicios-form/tipo-servicios-form.component";
import { EditarTipoServicioComponent } from "./components/editar-tipo-servicio/editar-tipo-servicio.component";
import { CrearTipoServicioComponent } from "./components/crear-tipo-servicio/crear-tipo-servicio.component";

export const TipoServiciosRoutes: Routes = [
  {
    path: '',
    component: TipoServiciosPageComponent,
  },
  {
    path: 'new',
    component: CrearTipoServicioComponent,
  },
  {
    path: 'edit/:id',
    component: EditarTipoServicioComponent,
  },
  {
    path: '**',
    redirectTo: '',
  }
];
