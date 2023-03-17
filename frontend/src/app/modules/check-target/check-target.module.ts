import { NgModule } from '@angular/core';
import { SharedModule } from '@app/modules/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from '@app/modules/app-routing.module';

import { checkTargetComponent } from '@app/components/viewers/check-target/check-target.component';
import { checkTargetSearchComponent } from '@app/components/contents/check-target/check-target-search/check-target-search.component';
import { checkTargetGridComponent } from '@app/components/contents/check-target/check-target-grid/check-target-grid.component';
//import { checkTargetDetailComponent } from '@app/components/contents/check-target/check-target-detail/check-target-detail.component';


import { checkTargetService } from '@app/services/check-target.service';



@NgModule({
	providers: [
    checkTargetService
	],
    declarations: [
      checkTargetComponent
      ,checkTargetSearchComponent
      ,checkTargetGridComponent
      //,checkTargetDetailComponent
    ],
    imports: [
        AppRoutingModule,
        SharedModule,
        FormsModule,
        ReactiveFormsModule
	  ],
	  entryComponents: [
	]
  })

  export class checkTargetModule {
  }
