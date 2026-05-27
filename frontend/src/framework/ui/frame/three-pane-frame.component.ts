import { EventService } from '@cfw/event/event.service';
import { FrameSelectChangeEventData } from '@cfw/event/frame-select-change-event.data';
import { FrameSizeChangeEventData } from '@cfw/event/frame-size-change-event.data';
import {
	Component, ElementRef, EventEmitter, Input, Output, ViewChild, Renderer,
	NgZone, ChangeDetectionStrategy, ChangeDetectorRef, AfterContentInit,
	ContentChildren, QueryList
} from '@angular/core';

import { takeUntil } from 'rxjs/operators';

import { LoadingService } from '../../service/loadingService';
import { FrameCore } from '../script/frameCore'

@Component({
	selector: 'three-pane-frame',
	templateUrl: 'three-pane-frame.component.html',
	styleUrls: ['./frame.component.css'],
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class ThreePaneFrameComponent extends FrameCore implements AfterContentInit {

	@Input() ratio: number[][];

	/** 画面枠切り替え判定用 */
	@Input() frameId: number;
	@Output() frameIdChange = new EventEmitter<number>();

	/** 画面幅 */
	@Input() frameWidth: number[];
	@Output() frameWidthChange = new EventEmitter<number[]>();

	@ViewChild('contentMain') contentMain: ElementRef;
	@ViewChild('left') left: ElementRef;
	@ViewChild('center') center: ElementRef;

	@Output() onExport = new EventEmitter();

	/**
	 * 画面枠幅変更タイプ
	 * 0:左の枠を選択
	 * 1:右の枠を選択
	 */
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
		if (this.moveType !== 0 && this.moveType !== 1) return;
		this.moveType = undefined;
		this.frameWidthChange.emit(this.frameWidth);
		this.listenFunc();
		this.eventService.emit(new FrameSizeChangeEventData());
	}

	/** フレームサイズ変更 */
	mousemove(event: MouseEvent): void {
		// 非表示は対象外
		if (!this.contentMain.nativeElement.offsetParent) return;

		// moveTypeがない場合は対象外
		if (this.moveType !== 0 && this.moveType !== 1) return;

		const width = this.contentMain.nativeElement.clientWidth;
		const target = this.moveType === 0 ? this.left : this.center;
		let leftWidth = (event.pageX - target.nativeElement.offsetLeft) / width * 100;

		let rightWidth: number;

		if (leftWidth <= 0) {
			leftWidth = 0;
			rightWidth = 100 - this.frameWidth[this.moveType === 0 ? 2 : 0];
		} else {
			rightWidth = 100;
			rightWidth -= leftWidth;
			rightWidth -= this.frameWidth[this.moveType === 0 ? 2 : 0];
			if (rightWidth <= 0) {
				rightWidth = 0;
				leftWidth = 100 - this.frameWidth[this.moveType === 0 ? 2 : 0];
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
