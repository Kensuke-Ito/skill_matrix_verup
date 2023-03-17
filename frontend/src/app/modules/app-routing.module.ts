import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

import { checkTargetComponent } from "@app/components/viewers/check-target/check-target.component";
import { checkSkillLvComponent } from "@app/components/viewers/check-skillLv/check-skillLv.component";

import { ManageComponent } from "@app/components/viewers/manage/manage.component";
import { SkillInputComponent } from "@app/components/viewers/skill-input/skill-input.component";
import { NextTermSkillSettingComponent } from "@app/components/viewers/nextTermSkillSetting/nextTermSkillSetting.component";
import { exportAndImportSetSkillComponent } from "@app/components/viewers/exportAndImportSetSkill/exportAndImportSetSkill.component";

/**tab settings */
const appRoutes: Routes = [
	{
		path: "",
		redirectTo: "",
		pathMatch: "full",
	},
	{
		//個人スキル入力(被評価者)
		path: "skillInput",
		component: SkillInputComponent,
		data: { isEval: false },
	},
	{
		//個人スキル入力(評価者)
		path: "skillEvaluation",
		component: SkillInputComponent,
		data: { isEval: true },
	},
	{
		path: "checkTarget",
		component: checkTargetComponent,
	},
	{
		path: "checkSkillLv",
		component: checkSkillLvComponent,
	},

	{
		path: "manage",
		component: ManageComponent,
		//data: { safeLangChange: true },
	},
	{
		path: "setSkill",
		component: exportAndImportSetSkillComponent,
	},
	{
		path: "skillSetting",
		component: NextTermSkillSettingComponent,
		//data: { safeLangChange: true },
	},
	{
		path: "**",
		component: SkillInputComponent,
	},
];
@NgModule({
	imports: [RouterModule.forRoot(appRoutes, { useHash: true })],
	exports: [RouterModule],
})
export class AppRoutingModule {}
