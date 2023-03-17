import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { AppRoutingModule } from "../app-routing.module";
import { SharedModule } from "../shared.module";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NextTermSkillSettingComponent } from "@app/components/viewers/nextTermSkillSetting/nextTermSkillSetting.component";
import { SkillSettingService } from "@app/services/skillSetting/skillSetting.service";
import { CommonCheckbox } from "@app/components/contents/nextTermSkillSetting/commonCheckbox";
import { ExDate } from "@app/components/contents/nextTermSkillSetting/exDate";

@NgModule({
	imports: [
		AppRoutingModule,
		CommonModule,
		SharedModule,
		FormsModule,
		ReactiveFormsModule,
	],
	declarations: [
		NextTermSkillSettingComponent,
		ExDate,
		CommonCheckbox
	],
	entryComponents:[
		CommonCheckbox,
		ExDate
	],
	providers: [SkillSettingService],
})
export class NextTermSkillSettingModule {}
