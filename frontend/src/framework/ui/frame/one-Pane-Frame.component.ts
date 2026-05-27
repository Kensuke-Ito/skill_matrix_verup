import { EventService } from '../../event/event.service';
import {
	Component, ElementRef, EventEmitter, Input, Output, ViewChild, Renderer,
	NgZone, ChangeDetectionStrategy, ChangeDetectorRef, AfterContentInit,
	ContentChildren, QueryList, OnDestroy
} from '@angular/core';

import { takeUntil } from 'rxjs/operators';

import { LoadingService } from '../../service/loadingService';
import { FrameCore } from '../script/frameCore'

@Component({
	selector: 'one-pane-frame',
	templateUrl: 'one-Pane-Frame.component.html',
	styleUrls: ['./frame.component.css'],
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class OnePaneFrameComponent extends FrameCore implements AfterContentInit, OnDestroy {

	@Output() onExport = new EventEmitter();

	private moveType: number;
	private listenFunc: Function;

	constructor(
		private eventService: EventService,
		private renderer: Renderer,
		private loadingService: LoadingService,
		private cd: ChangeDetectorRef
	) {
		super();

		const loading = this.loadingService.show();
		this.onShownSubject
			.pipe(takeUntil(this.componentDestroyed$))
			.subscribe(
				(_) => {
					loading.destroy();
				});
	}

	/** Exportボタン押下 */
	export(): void {
		console.log(this.onExport.observers.length);
		this.onExport.emit();
	}

	@ContentChildren(FrameCore) allContents: QueryList<FrameCore>;
	private initContentsCount: number = 0;

	ngAfterContentInit() {
		if (this.allContents.length > 0) {
			this.allContents.forEach(item => {
				item.onShownSubject.pipe(
					takeUntil(this.componentDestroyed$))
					.subscribe(
						(_) => {
							this.initContentsCount++;
							if (this.initContentsCount >= this.allContents.length)
								this.onShownSubject.next();
						});
			});
		}
		else {
			this.onShownSubject.next();
		}
	}
}
