/******************
Author: Satoshi Ito
******************/

import { environment } from 'environments/environment';
import { Component, Renderer, Input, OnInit, ViewContainerRef, Output, EventEmitter } from '@angular/core';
import { TranslateService, LangChangeEvent } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { Version } from '@cfw/version';

import { FrameworkInfo } from "./frameworkInfo.component";
import { LanguageCore } from '@cfw/datas/LanguageCore'
import { DialogService } from '@cfw/service/dialogService';

@Component({
	selector: 'header',
	templateUrl: 'header.component.html',
	styleUrls: ['header.component.css']
})
export class HeaderComponent implements OnInit {

	@Input() userId: string;
	@Input() lang: string
	@Input() language: LanguageCore = new LanguageCore();

	@Output() onLangChange = new EventEmitter<string>();

	production: boolean;

	constructor(
		private translateService: TranslateService,
		private renderer: Renderer,
		private router: Router,
		private viewContainerRef: ViewContainerRef,
		private dialogService: DialogService
	) {
		this.language.setDefaultLangage();

		this.lang = this.translateService.getDefaultLang();

		this.production = environment.production;

		this.translateService.onLangChange.subscribe(
			(x:LangChangeEvent) => {
				var url = this.router.url;
				this.router.navigateByUrl("").then(() => this.router.navigateByUrl(url));
				this.onLangChange.emit(x.lang);
			}
		);
	}

	ngOnInit(): void {
	}

	openVersion(): void {
		const compRef = this.dialogService.Instantiate(FrameworkInfo);
		const frameworkInfo = compRef.instance as FrameworkInfo;
		frameworkInfo.open();
	}

	helpOpen(): void {
		window.open(environment.externalSystem.help.url);
	}

	onChangeLang(event) {
		this.setLanguage(event);
	}

	private setLanguage(lang: string) {
		this.translateService.setDefaultLang(lang);
		this.translateService.use(lang);
	}
}
