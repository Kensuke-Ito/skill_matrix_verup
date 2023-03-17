/******************
Author: Satoshi Ito
******************/

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { HeaderComponent } from "@cfw-ui/header/header.component";
import { FrameworkInfo } from "@cfw-ui/header/frameworkInfo.component";
import { CollaboUIModule } from '@cfw-ui/cfw-ui.module';
import { CollaboServiceModule } from '@cfw-service/cfw-service.module';

@NgModule({
    declarations: [
		HeaderComponent,
		FrameworkInfo
	],
	imports: [
		CommonModule,
		FormsModule,
		ReactiveFormsModule,
		TranslateModule.forChild(),
		CollaboUIModule,
		CollaboServiceModule,
	],
	exports: [
		HeaderComponent
	],
	entryComponents: [
		FrameworkInfo
	]
  })

  export class HeaderModule {
  }