/******************
Author: Satoshi Ito
******************/

import { Component, ViewChild, forwardRef, ElementRef, Input, Output, AfterViewInit, OnChanges, OnDestroy, EventEmitter, NgZone, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { FormControl, Validators, ValidatorFn, ControlValueAccessor, FormGroup, NG_VALUE_ACCESSOR, NG_VALIDATORS } from '@angular/forms';
import { TranslateService } from "@ngx-translate/core";
import { TooltipDirective } from 'ngx-bootstrap/tooltip';
import { DatepickerDirective } from '../directives/datepicker.directive';

import { UICore, CollaboValidator, UIColor } from '../script';

import 'jquery';
import * as $ from 'jquery';
import * as moment from 'moment';

import 'rxjs/add/operator/delay'
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/debounceTime';
import { takeUntil } from 'rxjs/operators';

@Component({
	selector: 'cfw-input',
	templateUrl: './collabo-input.component.html',
	styleUrls: ['./collabo-input.component.css'],
	providers: [
		{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => CollaboInputComponent), multi: true },
		{ provide: NG_VALIDATORS, useExisting: forwardRef(() => CollaboInputComponent), multi: true }
	],
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class CollaboInputComponent extends UICore implements ControlValueAccessor, OnChanges, OnDestroy {

	@ViewChild('pop') protected pop: TooltipDirective;
	@ViewChild(DatepickerDirective) protected datepicker: DatepickerDirective;

	@Input('must') public must: boolean;
	@Input('fuzzy') public fuzzy: boolean;
	@Input('type') public _type: string;
	@Input('pic') public pic: string;
	@Input('placeholder') public placeholder: string;
	@Input('maxlength') public maxLength: number;
	@Input('minlength') public minLength: number;
	@Input('maxvalue') public maxValue: number;
	@Input('minvalue') public minValue: number;
	@Input('formControlName') public formControlName: string;
	@Input('name') public name: string;
	@Input('readonly') public readonly: boolean;
	@Input('disabled') public disabled: boolean;
	@Input('dateFormat') public dateFormat: string;
	@Input('isTooltip') isTooltip: boolean = true;
	@Input('isGroup') isGroup: boolean = false;
	@Input('isDatepicker') isDatepicker: boolean = true;
	@Input('class') public class: string;
	@Input('ownerGroup') public formGroup: FormGroup;
	@Input('exTraShowToolTip') public exTraShowToolTip: boolean = false;
	@Input('exTraMessError') public exTraMessError: string = "";
	
	@Output('errMsg') protected errMsg = new EventEmitter<string>();
	
	protected _input: FormControl = new FormControl();
	protected _defaultClass = 'form-control ';
	protected _style = {
		'backgroundColor': 'auto',
		'border-style': null,
		'border-color': null,
	};
	protected invalid: boolean;
	protected errors: any;
	protected isNoDirty: boolean;
	protected _attrType: string;

	get input() { return this._input; }
	get defaultClass() { return this._defaultClass; }
	get style() { return this._style; }
	get attrType() { return this._attrType; }

	protected exeValidators: ValidatorFn[] = new Array();

	propagateChange: any = () => { };
	validateFn: any = () => { };

	private static readonly defaultDateFormat = "yy/mm/dd,yymmdd";

	protected PicRegExp =
		{
			's9': /^(\-)?(\d+)$/,
			'r': /^(\-)?(\d+|(\d*(\.\d+)))$/,
			'x': /^[ -~｡-ﾟ]*$/,
			'k': /^[^ -~｡-ﾟ]*$/,
			'xk': /^([ -~｡-ﾟ]|[^ -~｡-ﾟ])*$/,
			'kx': /^([ -~｡-ﾟ]|[^ -~｡-ﾟ])*$/,
			'xu9': /^[A-Z0-9]*$/,
		};
		
	protected errorMessages =
		{
			'invalid': null,
			'must': null,
			'maxlength': null,
			'minlength': null,
			'range': null,
		};

	set inputValue(val) {
		this._input.setValue(val);
	}

	get inputValue() {
		return this._input.value;
	}
	writeValue(value) {
		this._input.setValue(value);
		if (!value) {
			this.isNoDirty = true;
		}
	}

	registerOnChange(fn) {
		this.ngOnChanges();
		this.propagateChange = fn;
	}

	registerOnTouched() { }

	get onValueChangeObservable(): Observable<any> {
		return this._input.valueChanges;
	}

	setDisabledState(isDisabled: boolean): void {
		this.disabled = isDisabled === true ? true : undefined;
		this.cd.markForCheck();
	}

	constructor(
		private el: ElementRef,
		private translateService: TranslateService,
		private zone: NgZone,
		private cd: ChangeDetectorRef
	) {
		super();
		this.zone.runOutsideAngular(
			() => {
				translateService.get([
					'collaboFramework.collaboValidator.invalid',
					'collaboFramework.collaboValidator.must',
					'collaboFramework.collaboValidator.maxlength',
					'collaboFramework.collaboValidator.minlength',
					'collaboFramework.collaboValidator.range',
				]).take(1)
					.pipe(takeUntil(this.componentDestroyed$))
					.subscribe(word => {
						this.errorMessages['invalid'] = word['collaboFramework.collaboValidator.invalid'];
						this.errorMessages['must'] = word['collaboFramework.collaboValidator.must'];
						this.errorMessages['maxlength'] = word['collaboFramework.collaboValidator.maxlength'];
						this.errorMessages['minlength'] = word['collaboFramework.collaboValidator.minlength'];
						this.errorMessages['range'] = word['collaboFramework.collaboValidator.range'];
					});
			}
		);
		//zone.onMicrotaskEmpty.subscribe(() => { console.log('CollaboInputComponent: detect change'); });
	}

	ngOnInit() {
		this._attrType = this._type;
		this.checkFormat();
		this.setStyle();
		this.setTooltip();
		this.setValidators();

		if (this.datepicker != null) {
			this.datepicker.change
				.pipe(takeUntil(this.componentDestroyed$))
				.subscribe(
					v => {
						this._input.setValue(v);
					});
		}
		this.zone.runOutsideAngular(
			() => {
				this._input.valueChanges.debounceTime(200)
					.pipe(takeUntil(this.componentDestroyed$))
					.subscribe(v => {
						try {
							//親componentから呼び出すとregisterOnChangeが書き換わる
							//二度目に自身で再設定するため例外トラップする
							this.propagateChange(v);
						}
						catch (err) { }

						if (v) { this.isNoDirty = false; }
						this.setErrorTooltip();
						if (!this.isTooltip) { this.pop.hide(); }
					});
				if (this.pop != null) {
					if (this.isTooltip) {
						this.pop.tooltipChange.delay(100)
							.pipe(takeUntil(this.componentDestroyed$))
							.subscribe(
								() => {
									this.pop.show();
								});
					}
				}
			});
	}

	ngOnChanges() {
		this._attrType = this._type;
		this.checkFormat();
		this.setStyle();
		this.setTooltip();
		this.setValidators();
	}

	onCheck(event) {
		if (this._type === "checkbox") {
			this._input.setValue(!!event.currentTarget.checked);
		}
	}

	validate(c: FormControl) {
		this.invalid = true;
		var result: any;
		for (var i = 0; i < this.exeValidators.length; i++) {
			result = this.exeValidators[i](c);
			if (result !== null) {
				this._input.setErrors(result);
				return result;
			}
		}
		this._input.setErrors(null);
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
		if (this.minLength != null) {
			this.exeValidators.push(Validators.minLength(this.minLength));
		}
		if (this.pic) {
			if (this.PicRegExp[this.pic]) {
				this.exeValidators.push(Validators.pattern(this.PicRegExp[this.pic]));
			}
		}
		if (this._type === "number") {
			this.exeValidators.push(CollaboValidator.collaboValidatorNumber());
			if (this.maxValue || this.minValue) {
				this.exeValidators.push(CollaboValidator.collaboValidatorRange(this.maxValue, this.minValue, this.must));
			}
		}
		if (this._type === "date") {
			this.exeValidators.push(CollaboValidator.collaboValidatorDate(this.dateFormat, this.must));
		}
	}

	protected setStyle() {
		this._style['backgroundColor'] = undefined;
		this._style['border-style'] = undefined;
		this._style['border-color'] = undefined;
		if (this.must) {
			this._style['backgroundColor'] = UIColor.backgroundColor_must;
		}
		if (this.fuzzy) {
			this._style['border-style'] = UIColor.borderStyle_fuzzy;
			this._style['border-color'] = UIColor.borderColor_fuzzy;
		}
		if (this.readonly) {
			this._style['backgroundColor'] = UIColor.backgroundColor_readonly;
		}
		else {
			this.readonly = undefined;
		}
		if (this._type === "number") {
			this._attrType = "text"
		}
		if (this._type === "date") {
			this._attrType = "text"
		}
		{
			if (this.dateFormat == '' || this.dateFormat == null || this.dateFormat == undefined) {
				this.dateFormat = CollaboInputComponent.defaultDateFormat;
			}

			if (this._type !== "date" || this.isDatepicker == false) {
				this.datepicker.hide();
				this.isDatepicker = false;
			}
			else {
				if (this._type === "date" && this.isDatepicker == true) {
					this.datepicker.show(this.dateFormat.split(',')[0]);
					this.isDatepicker = true;
				}
			}
		}
	}

	protected setTooltip() {
		this.pop._animation = false;
		this.pop._fadeDuration = 0;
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
		else if (this._input.errors && !this.isNoDirty) {
			errMsg = this.getErrorMsg(this._input.errors);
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
		this.errMsg.emit(errMsg);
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
			errMsg = this.errorMessages['maxlength'].replace(/{max}/gi, this._input.errors.maxlength.requiredLength);
		}
		else if (errors.minlength) {
			errMsg = this.errorMessages['minlength'].replace(/{min}/gi, this._input.errors.minlength.requiredLength);
		}
		else if (errors.pattern) {
			errMsg = this.errorMessages['invalid'];
		}
		else if (errors.rangeError) {
			var max = errors.rangeError.max;
			max = max ? max : "";
			var min = errors.rangeError.min;
			min = min ? min : "";
			errMsg = this.errorMessages['range'];
			errMsg = errMsg.replace(/{max}/gi, max);
			errMsg = errMsg.replace(/{min}/gi, min);
		}
		return errMsg;
	}

	protected getName(): string {
		if (this.name != '' && this.name != null && this.name != undefined) {
			return this.name;
		}
		if (this.formControlName != '' && this.formControlName != null && this.formControlName != undefined) {
			return this.formControlName;
		}
		return "";
	}

	protected checkFormat(): void {
		if (typeof (this.isDatepicker) === "string") {
			console.error(
				'Setting error! isDatepicker=[' + this.isDatepicker + '] bat format.'
				+ '\n Prease change format "[isDatepicker]=\'true\'".' + "--->name=" + this.getName());
		}

		if (this.pic) {
			if (!this.PicRegExp[this.pic]) {
				console.error('Setting error! [' + this.pic + '] no supported pic.' + "--->name=" + this.getName())
			}
		}
	}
}
