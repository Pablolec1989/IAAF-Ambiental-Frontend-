import { Routes } from "@angular/router";
import { ClientesListComponent } from "./components/clientes-list/clientes-list.component";
import { ClientePageComponent } from "./pages/clientes-page/clientes-page.component";

export const ClientesRoutes: Routes = [
  {
    path:'',
    component: ClientePageComponent
  },
  {
    path: '**',
    redirectTo: 'list'
  }
]