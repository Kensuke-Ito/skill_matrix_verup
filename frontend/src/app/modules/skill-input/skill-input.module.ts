import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { AppRoutingModule } from "../app-routing.module";
import { SharedModule } from "../shared.module";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { SkillInputService } from "@app/services/skill-input.service";
import { SkillInputComponent } from "@app/components/viewers/skill-input/skill-input.component";
import { SkillInputGridComponent } from "@app/components/contents/skill-input/skill-input-grid/skill-input-grid.component";
import { SkillInputSelectorComponent } from "@app/components/contents/skill-input/skill-input-selector/skill-input-selector.component";

@NgModule({
	imports: [
		AppRoutingModule,
		CommonModule,
		SharedModule,
		FormsModule,
		ReactiveFormsModule,
	],
	declarations: [
		SkillInputComponent,
		SkillInputGridComponent,
		SkillInputSelectorComponent,
	],
	providers: [SkillInputService],
})
export class SkillInputModule {}
