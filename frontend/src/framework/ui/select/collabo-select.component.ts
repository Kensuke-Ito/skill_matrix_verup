/******************
Author: Satoshi Ito
******************/

import { Component, ViewChild, forwardRef, ElementRef, Input, AfterViewInit, OnChanges, Output, EventEmitter, ChangeDetectorRef } from '@angular/core';
import { FormControl, Validators, ValidatorFn, ControlValueAccessor, FormGroup, NG_VALUE_ACCESSOR, NG_VALIDATORS } from '@angular/forms';
import { TranslateService } from "@ngx-translate/core";
import { TooltipDirective } from 'ngx-bootstrap/tooltip';

import { UICore, UIColor } from '../script';

import 'jquery';
import * as $ from 'jquery';
import * as moment from 'moment';

import 'rxjs/add/operator/delay'
import { takeUntil } from 'rxjs/operators';

@Component({
	selector: 'cfw-select',
	templateUrl: './collabo-select.component.html',
	styleUrls: ['./collabo-select.component.css'],
	providers: [
		{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => CollaboSelectComponent), multi: true },
		{ provide: NG_VALIDATORS, useExisting: forwardRef(() => CollaboSelectComponent), multi: true }
	]
})
export class CollaboSelectComponent extends UICore implements ControlValueAccessor, OnChanges {

	@ViewChild('pop') public pop: TooltipDirective;

	@Input('must') public must: boolean;
	@Input('option-data') public optionData: any[];
	@Input('option-value') public optionValue: string;
	@Input('option-text') public optionText: string;
	@Input('color-data') public colorData: any[];
	@Input('option-color') public optionColor: string = "color";
	@Input('addNoValue') public addNoValue: boolean = false;
	@Input('placeholder') public placeholder: string = "";
	@Input('readonly') public readonly: boolean;
	@Input('disabled') public disabled: boolean;
	@Input('isTooltip') public isTooltip: boolean = true;
	@Input('class') public class: string;
	@Input('ownerGroup') public formGroup: FormGroup;
	@Input('formControlName') public formControlName: string;

	@Output('onChangeSelect') onChangeSelect = new EventEmitter<any>();

	protected _formControl: FormControl = new FormControl();
	protected _defaultClass = ' form-control selectBox';
	protected _style = {
		'color': 'auto',
		'backgroundColor': 'auto',
		'border-style': null,
		'border-color': null,
	};
	protected invalid: boolean;
	protected errors: any;
	protected isNoDirty: boolean;

	get formControl() { return this._formControl; }
	get defaultClass() { return this._defaultClass; }
	get style() { return this._style; }

	protected exeValidators: ValidatorFn[] = new Array();

	propagateChange: any = () => { };
	validateFn: any = () => { };

	protected errorMessages =
		{
			'invalid': null,
			'must': null,
		};

	set formControlValue(val) {
		this._formControl.setValue(val);
	}
	get formControlValue() {
		return this._formControl.value;
	}
	writeValue(value) {
		this._formControl.setValue(value);
		if (!value) {
			this.isNoDirty = true;
			this._formControl.setValue(this.getFirstValue());
		}
	}
	registerOnChange(fn) {
		this.ngOnChanges();
		this.propagateChange = fn;
	}
	registerOnTouched() { }

	setDisabledState(isDisabled: boolean): void {
		this.disabled = isDisabled === true ? true : undefined;
		this.cd.markForCheck();
	}

	constructor(
		private el: ElementRef,
		private translateService: TranslateService,
		private cd: ChangeDetectorRef
	) {
		super();

		translateService.get([
			'collaboFramework.collaboValidator.invalid',
			'collaboFramework.collaboValidator.must',
		]).take(1)
			.pipe(takeUntil(this.componentDestroyed$))
			.subscribe(word => {
				this.errorMessages['invalid'] = word['collaboFramework.collaboValidator.invalid'];
				this.errorMessages['must'] = word['collaboFramework.collaboValidator.must'];
			});
	}

	/**optionデータから要素名でvalueを取得する */
	protected getOptionValue(item) {
		try {
			if (item == null) {
				return null;
			}
			if (typeof item[this.optionValue] === 'undefined') {
				console.error("Missing property of value : " + this.optionValue);
				return null;
			}
			return item[this.optionValue];
		}
		catch (e) {
			console.error(e.message);
		}
	}
	/**optionデータから要素名でtextを取得する */
	protected getOptionText(item) {
		try {
			if (item == null) {
				return null;
			}
			if (typeof item[this.optionValue] === 'undefined') {
				console.error("Missing property of text : " + this.optionText);
				return null;
			}
			return item[this.optionText];
		}
		catch (e) { }
	}
	/**colorDataからvalue値で色を取得する */
	protected getOptionColor(item) {
		try {
			if (item == null) {
				return this.must ? UIColor.backgroundColor_must : UIColor.color_white;
			}
			if (this.colorData == null) {
				return this.must ? UIColor.backgroundColor_must : UIColor.color_white;
			}
			if (typeof this.colorData[item] === 'undefined') {
				return this.must ? UIColor.backgroundColor_must : UIColor.color_white;
			}
			return this.colorData[item];
		}
		catch (e) {
			return undefined;
		}
	}

	ngOnInit() {
		this.setStyle();
		this.setTooltip();
		this.setValidators();
		if (this._formControl.value == null) {
			this._formControl.setValue(this.getFirstValue());
		}

		this._formControl.valueChanges.delay(100)
			.pipe(takeUntil(this.componentDestroyed$))
			.subscribe(v => {
				try {
					//親componentから呼び出すとregisterOnChangeが書き換わる
					//二度目に自身で再設定するため例外トラップする
					this.propagateChange(v);
				}
				catch (err) { }

				if (v) {
					this.isNoDirty = false;
				}
				this.setStyle();
				if (this.isTooltip) {
					this.setErrorTooltip();
				}
				this.onChangeSelect.emit(this._formControl.value)
			});
		this.pop.tooltipChange.delay(100)
			.pipe(takeUntil(this.componentDestroyed$))
			.subscribe(() => { this.pop.show(); });
	}

	ngOnChanges() {
		this.setStyle();
		this.setTooltip();
		this.setValidators();
		if (this._formControl.value === null) {
			var fValue = this.getFirstValue();
			if (this._formControl.value !== fValue) {
				this._formControl.setValue(fValue);
			}
		}
	}

	/**option配列の1番目の要素からvalueを取得 */
	protected getFirstValue(): string {
		try {
			if (this.addNoValue) {
				return "";
			}
			return this.getOptionValue(this.optionData[0]);
		}
		catch (e) {
			return null;
		}
	}

	validate(c: FormControl) {

		this.invalid = true;
		var result: any;

		for (var i = 0; i < this.exeValidators.length; i++) {
			result = this.exeValidators[i](c);
			if (result !== null) {
				this._formControl.setErrors(result);
				return result;
			}
		}
		this._formControl.setErrors(null);
		this.invalid = false;
		return null;
	}

	protected setValidators() {

		this.exeValidators = new Array();

		if (this.must) {
			this.exeValidators.push(Validators.required);
		}
	}

	protected setStyle() {

		this._style['backgroundColor'] = undefined;

		if (this.must) {
			this._style['backgroundColor'] = UIColor.backgroundColor_must;
		}

		var customColor = this.getOptionColor(this._formControl.value);
		if (customColor != undefined) {
			this._style['backgroundColor'] = customColor;
		}

		if (this.readonly) {
			this._style['backgroundColor'] = UIColor.backgroundColor_readonly;
		}
		else {
			this.readonly = undefined;
		}

		if (this._formControl.value === null || this._formControl.value === "") {
			this._style['color'] = UIColor.color_placeholder;
		}
		else {
			this._style['color'] = undefined;
		}
	}

	protected setErrorTooltip() {
		var errMsg: string;
		errMsg = "";

		if (this.formGroup) {
			if (typeof this.formGroup.controls[this.formControlName] !== 'undefined') {
				var fc = this.formGroup.controls[this.formControlName];
				if (fc) {
					if (fc.errors && !this.isNoDirty) {
						errMsg = this.getErrorMsg(fc.errors);
					}
				}
			}
		}
		else if (this._formControl.errors && !this.isNoDirty) {
			errMsg = this.getErrorMsg(this._formControl.errors);
		}

		if (errMsg !== "") {
			if (this.pop.tooltip !== errMsg) {
				this.pop.hide();
				this.pop.tooltip = errMsg;
				this.pop.tooltipChange.emit(errMsg);
			}
		}
		else {
			this.pop.tooltip = "";
			this.pop.hide();
		}
	}

	protected getErrorMsg(errors: any) {
		var errMsg: string;
		errMsg = this.errorMessages['invalid'];

		if (errors.message) {
			errMsg = errors.message;
		}
		else if (errors.required) {
			errMsg = this.errorMessages['must'];
		}

		return errMsg;
	}

	protected setTooltip() {
		this.pop._animation = false;
		this.pop._fadeDuration = 0;
	}
}
