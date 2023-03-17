import { Pipe, PipeTransform } from '@angular/core';
import * as moment from 'moment';

@Pipe({
	name: 'dateFormatter'
})
export class DateFormatterPipe implements PipeTransform {

	transform(timestampMills: number, args: { format: string, default: string }): string {
		return timestampMills
			? moment.unix(timestampMills).format(args.format)
			: args.default;
	}
}
