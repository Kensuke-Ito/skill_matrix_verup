import { EventService } from '../../event/event.service';
import { FrameSelectChangeEventData } from '../../event/frame-select-change-event.data';
import { FrameSizeChangeEventData } from '../../event/frame-size-change-event.data';
import {
	Component, ElementRef, EventEmitter, Input, Output, ViewChild, Renderer,
	NgZone, ChangeDetectionStrategy, ChangeDetectorRef, AfterContentInit,
	ContentChildren, QueryList, OnDestroy
} from '@angular/core';

import { takeUntil } from 'rxjs/operators';

import { LoadingService } from '../../service/loadingService';
import { FrameCore } from '../script/frameCore'

@Component({
	selector: 'two-pane-frame',
	templateUrl: 'two-Pane-Frame.component.html',
	styleUrls: ['./frame.component.css'],
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class TwoPaneFrameComponent extends FrameCore implements AfterContentInit, OnDestroy {

	@Input() ratio: number[][];

	/** 画面枠切り替え判定用 */
	@Input() frameId: number;
	@Output() frameIdChange = new EventEmitter<number>();

	/** 画面幅 */
	@Input() frameWidth: number[];
	@Output() frameWidthChange = new EventEmitter<number[]>();

	@ViewChild('contentMain') contentMain: ElementRef;
	@ViewChild('left') left: ElementRef;
	@ViewChild('right') right: ElementRef;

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

	changeFrame(): void {
		this.setFrameId();
		this.setFrameWidth();
		this.eventService.emit(new FrameSelectChangeEventData());
	}

	/** フレームID設定 */
	private setFrameId(): void {
		this.frameId = (this.frameId + 1) % this.ratio.length;
		this.frameIdChange.emit(this.frameId);
	}

	/** フレーム幅設定 */
	private setFrameWidth(): void {
		this.frameWidth = this.ratio[this.frameId];
		this.frameWidthChange.emit(this.frameWidth);
	}

	/** Exportボタン押下 */
	export(): void {
		console.log(this.onExport.observers.length);
		this.onExport.emit();
	}

	/** フレームサイズ変更開始 */
	start(moveType: number): void {
		this.moveType = moveType;
		this.listenFunc = this.renderer.listen(this.contentMain.nativeElement, 'mousemove', (x) => this.mousemove(x));
	}

	/** フレームサイズ変更終了 */
	stop(): void {
		if (this.moveType !== 0) return;
		this.moveType = undefined;
		this.frameWidthChange.emit(this.frameWidth);
		this.listenFunc();
		this.eventService.emit(new FrameSizeChangeEventData());
	}

	mousemove(event: MouseEvent): void {
		if (!this.contentMain.nativeElement.offsetParent) return;
		if (this.moveType !== 0) return;

		const width = this.contentMain.nativeElement.clientWidth;
		const target = this.moveType === 0 ? this.left : this.right;
		let leftWidth = (event.pageX - target.nativeElement.offsetLeft) / width * 100;

		let rightWidth: number;

		if (leftWidth <= 1) {
			leftWidth = 0;
			rightWidth = 100;
		} else {
			rightWidth = 100;
			rightWidth -= leftWidth;
			if (rightWidth <= 1) {
				rightWidth = 0;
				leftWidth = 100;
			}
		}
		this.frameWidth[this.moveType] = leftWidth;
		this.frameWidth[this.moveType + 1] = rightWidth;

		this.cd.markForCheck();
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
