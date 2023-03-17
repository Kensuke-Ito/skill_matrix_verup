/******************
Author: Satoshi Ito
******************/

import { FormControl, ValidatorFn } from '@angular/forms';
import * as moment from 'moment';

export class CollaboValidator {
	/**数値チェック */
	static collaboValidatorNumber(): ValidatorFn {
		return (c: FormControl) => {
			let err = {
				typeError: {
					given: c.value,
					type: "number"
				}
			};
			if (c.value == null) { return null; }
			return isNaN(c.value) ? err : null;
		}
	}

	/**下限上限チェック */
	static collaboValidatorRange(maxValue, minValue, required: boolean): ValidatorFn {
		return (c: FormControl) => {
			let err = {
				rangeError: {
					given: c.value,
					max: maxValue,
					min: minValue
				}
			};
			if (c.value == null && !required) { return null; }
			return (c.value > +maxValue || c.value < +minValue) ? err : null;
		}
	}
	/**必須チェック */
	static collaboValidatorMust(): ValidatorFn {
		return (c: FormControl) => {
			let err = {
				mustError: {
					given: c.value
				}
			};
			return c.value == "" ? err : null;
		}
	}
	/**日付型チェック */
	static collaboValidatorDate(format: string, required: boolean): ValidatorFn {
		function textToTimestamp(date: string, format: string): number | null {
			if (date === "" || date == null) { return null; }

			function counter(str, seq): number {
				return str.split(seq).length - 1;
			}

			format = format.toUpperCase();
			if (counter(format, "YY") == 1) {
				format = format.replace("YY", "YYYY")
			}

			let m = moment(date, format, true);
			return (!m.isValid) ? NaN : m.unix();
		}
		return (c: FormControl) => {
			let err = {
				dateError: {
					message: 'Invalid date'
				}
			};
			const formatArray = format.split(',');
			let i;
			for (i = 0; i < formatArray.length; i++) {
				let ts = textToTimestamp(c.value, formatArray[i]);

				if (ts === null) { return required ? err : null; }
				if (!Number.isNaN(ts)) { return null; }
			}
			if (i > 0) { return err; }
			return null;
		}
	}
}