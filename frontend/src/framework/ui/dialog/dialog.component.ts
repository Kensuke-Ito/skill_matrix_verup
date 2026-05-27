/******************
Author: Satoshi Ito
******************/


import {takeUntil} from 'rxjs/operators';
import { Component, ViewChild, Input, Output, OnDestroy, ElementRef, Renderer, NgZone, ChangeDetectionStrategy, ChangeDetectorRef } from "@angular/core";
import { ModalDirective } from 'ngx-bootstrap/modal';

import { LoadingService } from '@cfw/service/loadingService';
import { Subject } from 'rxjs';


declare var $: any;

@Component({
	selector: 'dialog',
	templateUrl: './dialog.component.html',
	styleUrls: ['./dialog.component.css'],
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class DialogComponent implements OnDestroy {
	myElement: HTMLElement;
	isDialogOpen: boolean = false;

	@Input() cssClass: string = "";
	@Input() isShowLoading: boolean = true;
	@Output() isMoveable: boolean = true;
	@ViewChild('dialog') dialog: ModalDirective;
	@ViewChild('modal') Modal: ElementRef;
	@ViewChild('content') Content: ElementRef;

	protected componentDestroyed$: Subject<boolean> = new Subject();

	public onClose = new Subject();
	public onOpen = new Subject();
	public onShown = new Subject();
	public onHidden = new Subject();
	public sizeChange = new Subject();
	public scrollEnd = new Subject();

	isShown: boolean = false;
	leftPos: number = 0;
	topPos: number = 0;
	private isMoving: boolean = false;
	private oldPageX: number;
	private oldPageY: number;
	private listenFunc: Function;

	constructor(
		elem: ElementRef,
		private renderer: Renderer,
		private loadingService: LoadingService,
		private zone: NgZone,
		private cd: ChangeDetectorRef
	) {
		this.myElement = elem.nativeElement;

		this.onShown.pipe(takeUntil(this.componentDestroyed$)).subscribe(
			(_) => {
				this.isShown = true;
			});
		this.onClose.pipe(takeUntil(this.componentDestroyed$)).subscribe(
			(_) => {
				this.isShown = false;
			});
	}

	open(): void {
		if (this.isShowLoading) {
			const loading = this.loadingService.show();
			this.onShown.pipe(
				takeUntil(this.componentDestroyed$))
				.subscribe(
					(_) => {
						loading.destroy();
					});
		}

		this.isDialogOpen = true;
		this.dialog.show();
		this.onOpen.next();
	}

	close() {
		this.isDialogOpen = false;
		this.scrollToTop();
		this.dialog.hide();
		this.onClose.next();
	}

	shown() {
		this.setTopPosMidle();
		this.onShown.next();
	}

	hidden() {
		//this.buttonUnLock();
		this.onHidden.next();
	}

	buttonLock() {
		let buttonList = this.myElement.querySelectorAll(".modal-content button");
		for (let idx = 0; idx < buttonList.length; idx++) {
			let button = buttonList.item(idx);
			button.setAttribute("disabled", "true");
		}
	}

	buttonUnLock() {
		let buttonList = this.myElement.querySelectorAll(".modal-content button");
		for (let idx = 0; idx < buttonList.length; idx++) {
			let button = buttonList.item(idx);
			button.removeAttribute("disabled");
		}
	}

	ngAfterViewInit() {
		let self = this;
		var div = this.myElement.querySelector(".scrollBody");
		$(div).on('DOMSubtreeModified propertychange', function () {
			self.sizeChange.next();
		});
	}

	public isScrollable() {
		var div = this.myElement.querySelector(".scrollBody")

		var scHeight = div.scrollHeight;
		var osHeight = div.clientHeight;

		return (scHeight != osHeight);
	}

	scrollToTop() {
		var div = this.myElement.querySelector(".scrollBody")
		div.scrollTop = 0;
	}

	onScroll($event) {
		var element = $event.target;
		var bottom = element.scrollTop + element.clientHeight;
		var top = element.scrollHeight;

		if (top <= bottom) {
			this.scrollEnd.next();
		}
	}

	onResize($event) {
		var clientWidth = this.Modal.nativeElement.clientWidth;
		var contentWidth = this.Content.nativeElement.clientWidth;

		var absLeftPos = this.leftPos + ((clientWidth - contentWidth) / 2);

		this.leftPos = absLeftPos < 0 ?
			-((clientWidth - contentWidth) / 2) : this.leftPos;
		this.leftPos = absLeftPos + contentWidth > clientWidth ?
			+((clientWidth - contentWidth) / 2) : this.leftPos;

		this.cd.markForCheck();
	}

	moveStart() {
		if (!this.isMoveable) return
		if (this.isMoving) return

		this.isMoving = true;
		this.listenFunc = this.renderer.listen(this.Modal.nativeElement, 'mousemove', (x) => this.mousemove(x));
	}

	moveEnd() {
		if (!this.isMoving) return

		this.listenFunc();
		this.isMoving = false;
		this.oldPageX = undefined;
		this.oldPageY = undefined;
	}

	mousemove(event: MouseEvent): void {

		if (!this.isMoving) return;

		if (this.oldPageX == undefined) {
			this.oldPageX = event.pageX
		}
		if (this.oldPageY == undefined) {
			this.oldPageY = event.pageY
		}

		this.leftPos += (event.pageX - this.oldPageX);
		this.topPos += (event.pageY - this.oldPageY) / (this.Modal.nativeElement.clientHeight - 60) * 100;
		this.oldPageX = event.pageX;
		this.oldPageY = event.pageY;

		if (this.topPos > 100.0) this.topPos = 100.0;
		else if (this.topPos < 0.0) this.topPos = 0.0;

		var clientWidth = this.Modal.nativeElement.clientWidth;
		var contentWidth = this.Content.nativeElement.clientWidth;

		var absLeftPos = this.leftPos + ((clientWidth - contentWidth) / 2);

		this.leftPos = absLeftPos < 0 ?
			-((clientWidth - contentWidth) / 2) : this.leftPos;
		this.leftPos = absLeftPos + contentWidth > clientWidth ?
			+((clientWidth - contentWidth) / 2) : this.leftPos;

		this.cd.markForCheck();
	}

	setTopPosMidle(): void {
		this.topPos = ((this.Modal.nativeElement.clientHeight - 60) / 2 - this.Content.nativeElement.clientHeight / 2);
		this.topPos = this.topPos / (this.Modal.nativeElement.clientHeight - 60) * 100;
	}

	ngOnDestroy() {
		this.componentDestroyed$.next(true);
		this.componentDestroyed$.complete();
	}
}
