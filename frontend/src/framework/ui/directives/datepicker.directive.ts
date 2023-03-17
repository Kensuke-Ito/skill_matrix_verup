import { Directive, OnInit, Output, Input, EventEmitter, ElementRef } from '@angular/core';
import { TranslateService } from "@ngx-translate/core";
declare var $: any;
import { takeUntil } from 'rxjs/operators';

import { UICore } from '../script/UICore';

@Directive({
	selector: '[datepicker]'
})
export class DatepickerDirective extends UICore {

	@Output()
	change: EventEmitter<string> = new EventEmitter<string>();
	@Output() ngModelChange: EventEmitter<any> = new EventEmitter(false);

	@Input() ddlDisp = false;
	@Input() disabled = false;
	@Input() dateFormat;

	constructor(
		private el: ElementRef,
		private translateService: TranslateService
	) {
		super();
	}

	ngOnInit() {

		if (this.disabled) return;
		this.translateService.get("collaboFramework.today").pipe(takeUntil(this.componentDestroyed$)).subscribe(
			(today: string) => {
				this.translateService.get("collaboFramework.close").pipe(takeUntil(this.componentDestroyed$)).subscribe(
					(close: string) => {

						$(this.el.nativeElement).datepicker(
							{
								changeYear: this.ddlDisp,  // 年選択をプルダウン化
								changeMonth: this.ddlDisp,  // 月選択をプルダウン化
								yearRange: "1900:+5", // 117年前～5年先まで選択可能
								showButtonPanel: true,
								closeText: close,
								currentText: today,
								isRTL: false,
								// navigationAsDateFormat: true,
								dateFormat: this.dateFormat,
								onSelect: (dateText) => {
									this.ngModelChange.emit(dateText);
									this.change.emit(dateText);
								}
							}
						);
						if (this.translateService.getDefaultLang() != "ja") {
							$.datepicker.setDefaults($.datepicker.regional["en"]);
						}
					}
				);
			}
		);

	}

	public getOption(optionName: string) {
		return $(this.el.nativeElement).datepicker('option', optionName);
	}

	public hide() {
		this.disabled = true;
		$(this.el.nativeElement).datepicker('destroy');
	}
	public show(format?: string) {
		this.disabled = false;
		this.dateFormat = format;
		this.ngOnInit();
	}
}
