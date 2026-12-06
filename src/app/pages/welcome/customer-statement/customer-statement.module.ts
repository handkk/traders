import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedModule } from '../shared.module';
import { CustomerStatementComponent } from './customer-statement.component';
import { CustomerStatementRoutingModule } from './customer-statement-routing.module';


@NgModule({
  declarations: [
    CustomerStatementComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    CustomerStatementRoutingModule
  ],
  exports: [
    SharedModule
  ]
})
export class CustomerStatementModule { }
