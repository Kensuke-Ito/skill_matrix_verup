/*Module*/
import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { HttpModule } from "@angular/http";

import { BsDropdownModule } from "ngx-bootstrap/dropdown";
import { TabsModule } from "ngx-bootstrap/tabs";
import { AccordionModule } from "ngx-bootstrap/accordion";
import { TreeModule } from "angular-tree-component";
import { TranslateModule } from "@ngx-translate/core";
import { ImportService } from '@app/services/import.service';

//cfw-ui
import { CollaboUIModule } from "@cfw-ui/cfw-ui.module";

/*service*/
import { CollaboServiceModule } from "@cfw-service/cfw-service.module";
import { WidgetComponent } from "@app/components/utils/widget/widget.component";

import { ChartsModule } from "ng2-charts";
//import { AccordionComponent } from "@app/components/utils/accordion/accordion.component";
import { UserService } from "@app/services/user.service";
import { AuthorityService } from "@app/services/authority.service";
import { LoadingManageService } from "@app/services/loading-manage.service";
import { ErrorService } from "@app/services/error.service";
import { MuratecGridComponent } from "@app/components/utils/mrt-grid/muratec-grid.component";
import { GridPagerComponent } from "@app/components/utils/mrt-grid/grid-pager.component";
import { MuratecGridService } from "@app/components/utils/mrt-grid/muratec-grid.service";

//angular-material
import {
	MatSelectModule,
	MAT_DATE_LOCALE,
	DateAdapter,
	MatDatepickerModule,
	MatNativeDateModule,
} from "@angular/material";
import { JPDateAdapter } from "@app/components/utils/adapter/jp-date-adapter";
import { AgGridChkboxRendererComponent } from "@app/components/utils/ag-grid/ag-grid-chkbox-renderer/ag-grid-chkbox-renderer.component";
import { ManualManageDialogComponent } from "@app/components/dialogs/manual-manage/manual-manage.component";
import { ImportExcelDialogComponent } from "@app/components/dialogs/importExcelDialog/importExcelDialog.component";
import { ManualManageService } from "@app/services/manual-manage.service";
import { Globals } from "@app/globals";
import { ResultImportDialogComponent } from "@app/components/dialogs/resultImportExcelDialog/resultImportExcelDialog.component";
import { ExportMasterService } from "@app/services/export-master.service";
import { LcDialogComponent } from "@app/components/dialogs/lcDialog/lcDialog.component";
import { LcDialogService } from "@app/services/lcDialog.service";


@NgModule({
	providers: [
		ChartsModule,
		UserService,
		AuthorityService,
		LoadingManageService,
		ErrorService,
		MuratecGridService,
		ManualManageService,
		ManualManageDialogComponent,
		ExportMasterService,		
		LcDialogService,
		{ provide: MAT_DATE_LOCALE, useValue: "ja-JP" },
		{ provide: DateAdapter, useClass: JPDateAdapter },
		Globals,
		ImportService,
	],
	imports: [
		CollaboUIModule,
		CollaboServiceModule,
		CommonModule,
		FormsModule,
		BsDropdownModule.forRoot(),
		TabsModule.forRoot(),
		AccordionModule.forRoot(),
		TreeModule,
		TranslateModule.forChild(),
		ReactiveFormsModule,

		MatSelectModule,
		MatDatepickerModule,
		MatNativeDateModule,
	
		
	],
	declarations: [
		WidgetComponent,
		MuratecGridComponent,
		GridPagerComponent,
		AgGridChkboxRendererComponent,
		ManualManageDialogComponent,
		ImportExcelDialogComponent,
		ResultImportDialogComponent,
		LcDialogComponent
	],
	exports: [
		CollaboUIModule,
		CommonModule,
		FormsModule,
		HttpModule,
		BsDropdownModule,
		TabsModule,
		AccordionModule,
		TreeModule,
		TranslateModule,

		WidgetComponent,
		MuratecGridComponent,

		AgGridChkboxRendererComponent,

		MatSelectModule,
		MatDatepickerModule,
		MatNativeDateModule,
	],
	entryComponents: [
		AgGridChkboxRendererComponent,
		ManualManageDialogComponent,
		ImportExcelDialogComponent,
		ResultImportDialogComponent,
		LcDialogComponent
	],
})
export class SharedModule {}
