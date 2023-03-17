/*モジュール*/
import { NgModule } from "@angular/core";
import { SharedModule } from "@app/modules/shared.module";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { AppRoutingModule } from "@app/modules/app-routing.module";

/**
 * service
 */
import { UserService } from "@app/services/user.service";
import { SkillRegisterService } from "@app/services/manage/skill-register.service";
import { LvManageService } from "@app/services/manage/lv-manage.service";
import { MstEvalService } from "@app/services/manage/mst-eval.service";
import { MstEmpService } from "@app/services/manage/mst-emp.service";
import { MstPartnerService } from "@app/services/manage/mst-partner.service";
import { MstLocationService } from "@app/services/manage/mst-loc.service";
import { MstColumnService } from "@app/services/manage/mst-column.service";
import { BaseManageService } from "@app/services/manage/base-manage.service";

/**
 * frame component
 */

import { ManageComponent } from "@app/components/viewers/manage/manage.component";

/**
 * inner component
 */
import { LvManageComponent } from "@app/components/contents/manage/lv-manage/lv-manage.component";
import { SkillRegisterComponent } from "@app/components/contents/manage/skill-register/skill-register.component";
import { MstEvalComponent } from "@app/components/contents/manage/mst-eval/mst-eval.component";
import { MstEmpComponent } from "@app/components/contents/manage/mst-emp/mst-emp.component";
import { MstPartnerComponent } from "@app/components/contents/manage/mst-partner/mst-partner.component";
import { MstLocationComponent } from "@app/components/contents/manage/mst-loc/mst-loc.component";
import { MstColumnComponent } from "@app/components/contents/manage/mst-column/mst-column.component";

/** Dialog */
import { BaseManageDialogComponent } from "@app/components/dialogs/base-manage/base-manage.component";

@NgModule({
	providers: [
		UserService,
		SkillRegisterService,
		LvManageService,
		MstEvalService,
		MstEmpService,
		MstPartnerService,
		MstLocationService,
		MstColumnService,
		BaseManageService,
		BaseManageDialogComponent,
	],
	declarations: [
		ManageComponent,
		LvManageComponent,
		SkillRegisterComponent,
		MstEvalComponent,
		MstEmpComponent,
		MstPartnerComponent,
		MstLocationComponent,
		MstColumnComponent,
		BaseManageDialogComponent,
	],
	imports: [AppRoutingModule, SharedModule, FormsModule, ReactiveFormsModule],
	entryComponents: [BaseManageDialogComponent],
})
export class ManageModule {}
