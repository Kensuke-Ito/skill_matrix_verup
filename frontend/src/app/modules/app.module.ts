import { BrowserModule } from "@angular/platform-browser";
import { NgModule, Injector } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { HttpClient, HttpClientModule } from "@angular/common/http";
import { HTTP_INTERCEPTORS } from "@angular/common/http";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { TranslateHttpLoader } from "@ngx-translate/http-loader";
import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "@app/components/app.component";

//cfw
import { CollaboUIModule, HeaderModule } from "@cfw/ui";
import { CustomInterceptor } from "@cfw/Interceptor/CustomInterceptor";
import { ServiceLocator } from "@cfw/Injector/serviceLocator";
import { Services } from "@cfw-service/services";

//新規moduleを追加する
//=============================================
import { SkillInputModule } from "./skill-input/skill-input.module";
import { checkTargetModule } from "@app/modules/check-target/check-target.module";
import { checkSkillLvModule } from "@app/modules/check-skillLv/check-skillLv.module";
import { ManageModule } from "@app/modules/manage/manage.module";

import { SearchEvaledModule } from "@app/modules/SearchEvaled/SearchEvaled.module";
import { ExcelClientService } from "@app/components/exportExcelJS/excelClient/excelClient";
import { LvManageTemplate } from "@app/components/exportExcelJS/excelTemplate/lv-manage-template";
import { ConfigService } from "@app/services/configService";
import { EvalManageTemplate } from "@app/components/exportExcelJS/excelTemplate/mst-eval-template";
import { EmpManageTemplate } from "@app/components/exportExcelJS/excelTemplate/mst-emp-template";
import { PartnerManageTemplate } from "@app/components/exportExcelJS/excelTemplate/mst-partner-template";
import { LocManageTemplate } from "@app/components/exportExcelJS/excelTemplate/mst-loc-template";
import { ColumnManageTemplate } from "@app/components/exportExcelJS/excelTemplate/mst-column-template";
import { SkillRegisterTemplate } from "@app/components/exportExcelJS/excelTemplate/skill-register-template";
import { ManualData } from "@app/components/dialogs/manual-manage/ManualData";
import { NextTermSkillSettingModule } from "./nextTermSkillSetting/nextTermSkillSetting.module";
import { exportAndImportSetSkillModule } from "./exportAndImportSetSkillGridComponent/exportAndImportSetSkillGridComponent.module";
//=============================================


export function createTranslateLoader(http: HttpClient) {
	return new TranslateHttpLoader(http, "./assets/i18n/", ".json");
}

@NgModule({
	providers: [
		{
			provide: HTTP_INTERCEPTORS,
			useClass: CustomInterceptor,
			multi: true,
		},
		ExcelClientService,
		SkillRegisterTemplate,
		LvManageTemplate,
		EvalManageTemplate,
		EmpManageTemplate,
		PartnerManageTemplate,
		LocManageTemplate,
		ColumnManageTemplate,
		ConfigService,
		ManualData
	],
	declarations: [AppComponent],
	bootstrap: [AppComponent],
	imports: [
		BrowserModule,
		FormsModule,
		HttpClientModule,
		AppRoutingModule,
		TranslateModule.forRoot({
			loader: {
				provide: TranslateLoader,
				useFactory: createTranslateLoader,
				deps: [HttpClient],
			},
		}),
		HeaderModule,
		CollaboUIModule,

		//新規moduleを追加する
		//=============================================
		SkillInputModule,
		checkTargetModule,
		checkSkillLvModule,
		ManageModule,
		exportAndImportSetSkillModule,
		
		SearchEvaledModule,
		NextTermSkillSettingModule
		
		//=============================================
	],
})
export class AppModule {
	constructor() {
		ServiceLocator.injector = Injector.create(
			Object.keys(Services).map((key) => ({
				provide: Services[key].provide,
				useClass: Services[key].provide,
				deps: Services[key].deps,
			}))
		);
	}
}
