import { Injectable, Type } from '@angular/core';
import { Subject } from 'rxjs/Subject';
import { Subscription } from 'rxjs/Subscription';

@Injectable()
export class EventService {

	// イベント監視
	private subject = new Subject<EventData>();
	private asObservable = this.subject.asObservable();

	// tslint:disable-next-line:no-any
	private map = new Map<any, Array<Subscription>>();


	/** イベント発火 */
	public emit(event: EventData): void {
		this.subject.next(event);
	}

	/** イベント受信 */
	// tslint:disable-next-line:no-any
	public subscribe<T>(component: any, t: Type<T>,  callback :(event:T)=>void):void{
		if(!this.map.has(component)){
			this.map.set(component, new Array<Subscription>());
		}
		this.map.get(component).push(
			this.asObservable.subscribe(event=>{
				if(!(event instanceof t))return;
				callback(event as T)
		}));
	}


	/** イベント削除 */
	// tslint:disable-next-line:no-any
	public unsubscribe(component: any):void{
		if(!this.map.has(component)) return;
		this.map.get(component).forEach(value=>value.unsubscribe());
		this.map.delete(component);
	}
}
