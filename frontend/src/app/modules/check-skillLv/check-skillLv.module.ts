import { NgModule } from '@angular/core';
import { SharedModule } from '@app/modules/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from '@app/modules/app-routing.module';

import { checkSkillLvComponent } from '@app/components/viewers/check-skillLv/check-skillLv.component';
import { checkSkillLvSearchComponent } from '@app/components/contents/check-skillLv/check-skillLv-search/check-skillLv-search.component';
import { checkSkillLvGridComponent } from '@app/components/contents/check-skillLv/check-skillLv-grid/check-skillLv-grid.component';
//import { checkSkillLvDetailComponent } from '@app/components/contents/check-skillLv/check-skillLv-detail/check-skillLv-detail.component';


import { checkSkillLvService } from '@app/services/check-skillLv.service';



@NgModule({
	providers: [
    checkSkillLvService
	],
    declarations: [
      checkSkillLvComponent
      ,checkSkillLvSearchComponent
      ,checkSkillLvGridComponent
      //,checkSkillLvDetailComponent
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

  export class checkSkillLvModule {
  }
