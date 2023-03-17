/******************
Author: Satoshi Ito
******************/

import { Component, ViewChild, forwardRef, ElementRef, Input, AfterViewInit, OnChanges, HostListener, ChangeDetectorRef } from '@angular/core';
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
	selector: 'cfw-textarea',
	templateUrl: './collabo-textarea.component.html',
	styleUrls: ['./collabo-textarea.component.css'],
	providers: [
		{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => CollaboTextareaComponent), multi: true },
		{ provide: NG_VALIDATORS, useExisting: forwardRef(() => CollaboTextareaComponent), multi: true }
	]
})
export class CollaboTextareaComponent extends UICore implements ControlValueAccessor, OnChanges {

	@ViewChild('pop') public pop: TooltipDirective;

	@Input('must') public must: boolean;
	@Input('rows') public rows: number;
	@Input('maxlength') public maxLength: number;
	@Input('placeholder') public placeholder: string;
	@Input('readonly') public readonly: boolean;
	@Input('disabled') public disabled: boolean;
	@Input('isTooltip') public isTooltip: boolean = true;
	@Input('class') public class: string;
	@Input('type') public type: string;
	@Input('ownerGroup') public formGroup: FormGroup;
	@Input('formControlName') public formControlName: string;

	protected _formControl: FormControl = new FormControl();
	protected _defaultClass = ' form-control ';
	protected _style = {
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
			'maxlength': null,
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
			'collaboFramework.collaboValidator.range',
		]).take(1)
			.pipe(takeUntil(this.componentDestroyed$))
			.subscribe(word => {
				this.errorMessages['invalid'] = word['collaboFramework.collaboValidator.invalid'];
				this.errorMessages['must'] = word['collaboFramework.collaboValidator.must'];
				this.errorMessages['maxlength'] = word['collaboFramework.collaboValidator.maxlength'];
			});
	}

	ngOnInit() {

		this.setStyle();
		this.setTooltip();
		this.setValidators();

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

				if (this.isTooltip) {
					this.setErrorTooltip();
				}
			});
		this.pop.tooltipChange.delay(100)
			.pipe(takeUntil(this.componentDestroyed$))
			.subscribe(() => { this.pop.show(); });
	}

	ngOnChanges() {
		this.setStyle();
		this.setTooltip();
		this.setValidators();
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
		if (this.maxLength != null) {
			this.exeValidators.push(Validators.maxLength(this.maxLength));
		}
	}

	protected setStyle() {

		this._style['backgroundColor'] = undefined;

		if (this.must) {
			this._style['backgroundColor'] = UIColor.backgroundColor_must;
		}
		if (this.readonly) {
			this._style['backgroundColor'] = UIColor.backgroundColor_readonly;
		}
		else {
			this.readonly = undefined;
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
		else if (errors.maxlength) {
			errMsg = this.errorMessages['maxlength'].replace(/{max}/gi, this._formControl.errors.maxlength.requiredLength);
		}

		return errMsg;
	}

	protected setTooltip() {
		this.pop._animation = false;
		this.pop._fadeDuration = 0;
	}

	/**キーから離れた時のイベント */
	@HostListener("keyup") keyUpEvent(): void {
		this.checkLength();
	}
	/**フォーカス外れた時のイベント */
	@HostListener("blur") blurEvent(): void {
		this.checkLength();
	}
	checkLength(): void {
		if (this.maxLength < this._formControl.value.length)
			this._formControl.setValue(this._formControl.value.substr(0, this.maxLength));
	}
}
