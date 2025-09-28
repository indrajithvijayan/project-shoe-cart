// src/app/shared/shared.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';
import { ProductCardComponent } from './product-card/product-card.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';  

@NgModule({
  declarations: [
    NavbarComponent,
    FooterComponent,
    ProductCardComponent,
    PagenotfoundComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule  
  ],
  exports: [
    NavbarComponent,
    FooterComponent,
    ProductCardComponent,
    RouterModule  
  ]
})
export class SharedModule { }
