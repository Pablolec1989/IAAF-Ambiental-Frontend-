import { Routes } from "@angular/router";
import { DashboardComponent } from "./dashboard.component.js";

export const DashboardRoutes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    children: [
      {
        path: 'tipo-servicios',
        loadChildren: () => import('src/app/features/tipos-servicios/tipo-servicios.routes.js')
          .then(m => m.TipoServiciosRoutes),
      },
      {
        path: 'clientes',
        loadChildren: () => import('src/app/features/clientes/clientes.routes.js')
          .then(m => m.ClientesRoutes),
      },
      {
        path: '**',
        redirectTo:'tipo-servicios'
      }
    ]
  }
];

export default DashboardRoutes;
