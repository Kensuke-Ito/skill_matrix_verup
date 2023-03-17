import { NgModule,CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { SharedModule } from '@app/modules/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {SearchEvaledDialog} from '@app/components/dialogs/SearchEvaled/searchEvaled-dialog.component'
import {SearchEvaledService} from '@app/services/SearchEvaled.service'

@NgModule({
	providers: [
		SearchEvaledService
	],
	declarations: [
		SearchEvaledDialog
	],
	imports: [
		SharedModule,
		FormsModule,
		ReactiveFormsModule
	],
	entryComponents: [
		SearchEvaledDialog
	],
	exports: [
		SearchEvaledDialog
	]
})
export class SearchEvaledModule {
}
