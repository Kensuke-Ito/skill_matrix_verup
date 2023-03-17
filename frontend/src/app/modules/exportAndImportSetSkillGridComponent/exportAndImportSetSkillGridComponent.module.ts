import { NgModule } from '@angular/core';
import { SharedModule } from '@app/modules/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from '@app/modules/app-routing.module';

import { checkSkillLvComponent } from '@app/components/viewers/check-skillLv/check-skillLv.component';
import { checkSkillLvSearchComponent } from '@app/components/contents/check-skillLv/check-skillLv-search/check-skillLv-search.component';
import { checkSkillLvGridComponent } from '@app/components/contents/check-skillLv/check-skillLv-grid/check-skillLv-grid.component';
//import { checkSkillLvDetailComponent } from '@app/components/contents/check-skillLv/check-skillLv-detail/check-skillLv-detail.component';


import { exportAndImportSetSkillComponent } from '@app/components/viewers/exportAndImportSetSkill/exportAndImportSetSkill.component';
import { exportAndImportSetSkillService } from '@app/services/exportAndImportSetSkill.service';
import { exportAndImportSetSkillGridComponent } from '@app/components/contents/exportAndImportSetSkill/exportAndImportSetSkill-grid/exportAndImportSetSkill-grid.component';
import { exportAndImportSetSkillSearchComponent } from '@app/components/contents/exportAndImportSetSkill/exportAndImportSetSkill-search/exportAndImportSetSkill-search.component';
import { CheckboxRender } from '@app/components/contents/exportAndImportSetSkill/exportAndImportSetSkill-grid/CheckboxRender';



@NgModule({
	providers: [
    exportAndImportSetSkillService
	],
    declarations: [
      exportAndImportSetSkillComponent,
      exportAndImportSetSkillGridComponent,
      exportAndImportSetSkillSearchComponent,
      CheckboxRender
    ],
    imports: [
        AppRoutingModule,
        SharedModule,
        FormsModule,
        ReactiveFormsModule,
        
	  ],
	  entryComponents: [
      CheckboxRender
	]
  })

  export class exportAndImportSetSkillModule {
  }
