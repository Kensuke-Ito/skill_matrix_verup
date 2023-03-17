/******************
Author: Satoshi Ito
******************/

/*Module*/
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AgGridModule } from 'ag-grid-angular/main';
import { ModalModule } from 'ngx-bootstrap/modal';
import { TranslateModule } from '@ngx-translate/core';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { LoadingModule } from 'ngx-loading';

//cfw-ui
import { DateFormatterPipe } from '@cfw/pipe/date-formatter.pipe';
import { DialogComponent } from '@cfw-ui/dialog/dialog.component';
import { MessageDialog } from "@cfw-ui/dialog/message-dialog.component";
import { ThreePaneFrameComponent } from '@cfw-ui/frame/three-pane-frame.component';
import { TwoPaneFrameComponent } from '@cfw-ui/frame/two-pane-frame.component';
import { OnePaneFrameComponent } from '@cfw-ui/frame/one-pane-frame.component';
import { CollaboInputComponent } from '@cfw-ui/input/collabo-input.component';
import { CollaboSelectComponent } from '@cfw-ui/select/collabo-select.component';
import { CollaboTextareaComponent } from '@cfw-ui/textarea/collabo-textarea.component';
import { DatepickerDirective } from "@cfw-ui/directives/datepicker.directive";
import { CollaboGridComponent, RowDeleteContentComponent, CollaboGridService } from "@cfw-ui/grid/collabo-grid.component";
import { AttachmentContentComponent } from "@cfw-ui/droparea/attachment.component"
import { LoadingComponent } from "@cfw-ui/loading/loading.component";

@NgModule({
	providers: [
	],
	imports: [
		CommonModule,
		FormsModule,
		ReactiveFormsModule,
		TranslateModule.forChild(),
        AgGridModule.withComponents([
			CollaboGridComponent,
			RowDeleteContentComponent
		]),
		ModalModule.forRoot(),
		TooltipModule.forRoot(),
		LoadingModule,
	],
	declarations: [
		DateFormatterPipe,
		DialogComponent,
		MessageDialog,
		ThreePaneFrameComponent,
		TwoPaneFrameComponent,
		OnePaneFrameComponent,
		CollaboInputComponent,
		CollaboSelectComponent,
		CollaboTextareaComponent,
		DatepickerDirective,
		CollaboGridComponent,
		AttachmentContentComponent,
		RowDeleteContentComponent,
		LoadingComponent,
	],
	exports: [
		ModalModule,
		LoadingModule,
		AgGridModule,
		DateFormatterPipe,
		DialogComponent,
		MessageDialog,
		ThreePaneFrameComponent,
		TwoPaneFrameComponent,
		OnePaneFrameComponent,
		CollaboInputComponent,
		CollaboSelectComponent,
		CollaboTextareaComponent,
		DatepickerDirective,
		CollaboGridComponent,
		AttachmentContentComponent,
		RowDeleteContentComponent,
		LoadingComponent,
	],
	entryComponents: [
		MessageDialog,
		LoadingComponent,
	]
})
export class CollaboUIModule { }
