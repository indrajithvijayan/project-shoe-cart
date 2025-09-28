import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PagenotfoundComponent } from './shared/pagenotfound/pagenotfound.component';
import { authGuard } from './core/guards/auth.guard';
const routes: Routes = [
  {path:'',loadChildren:()=>import('./features/home/home.module').then(m=>m.HomeModule)},
  {path:'home',redirectTo:'',pathMatch:'full'},
  {path:'auth',loadChildren:()=>import('./features/auth/auth.module').then(m=>m.AuthModule)},
  {path:'products',loadChildren:()=>import('./features/products/products.module').then(m=>m.ProductsModule)},
  {path:'cart',loadChildren:()=>import('./features/cart/cart.module').then(m => m.CartModule),canActivate:[authGuard]},
  {path:'checkout',loadChildren:()=>import('./features/checkout/checkout.module').then(m=>m.CheckoutModule),canActivate:[authGuard]},
  {path:'orders',loadChildren:()=>import('./features/orders/orders.module').then(m=>m.OrdersModule)},
  {path:'profile', loadChildren:() => import('./features/profile/profile.module').then(m => m.ProfileModule) },
    {path:'admin',loadChildren:()=>import('./features/admin/admin.module').then(m=>m.AdminModule)},
  {path:'**',component:PagenotfoundComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
