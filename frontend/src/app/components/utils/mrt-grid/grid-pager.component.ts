import { Component } from '@angular/core';

// tslint:disable-next-line:no-any
declare var Slick: any;

@Component({
	selector: 'app-grid-pager',
	templateUrl: './grid-pager.component.html',
	styleUrls: ['./grid-pager.component.css']
})
export class GridPagerComponent {

	/** SlickGrid dataView */
	// tslint:disable-next-line:no-any
	private dataView: any;

	/** ページサイズ変更 表示/非表示 */
	settingsExpanded = false;

	/** ページャー状態 */
	state: PagerState;

	// tslint:disable-next-line:no-any
	init(dataView: Promise<any>): void {
		dataView.then(item => {
			this.dataView = item;
			this.updatePager();

			// データ更新時などページャーを更新する
			this.dataView.onPagingInfoChanged.subscribe((e, pagingInfo) => {
				this.updatePager();
			});
		});
	}

	/** ページャー状態取得 */
	private getNavState(): PagerState {
		const cannotLeaveEditMode = !Slick.GlobalEditorLock.commitCurrentEdit();
		const pagingInfo: PagingInfo = this.dataView.getPagingInfo();
		const lastPage = pagingInfo.totalPages - 1;

		return {
			canGotoFirst: !cannotLeaveEditMode && pagingInfo.pageSize !== 0 && pagingInfo.pageNum > 0,
			canGotoLast:  !cannotLeaveEditMode && pagingInfo.pageSize !== 0 && pagingInfo.pageNum !== lastPage,
			canGotoPrev:  !cannotLeaveEditMode && pagingInfo.pageSize !== 0 && pagingInfo.pageNum > 0,
			canGotoNext:  !cannotLeaveEditMode && pagingInfo.pageSize !== 0 && pagingInfo.pageNum < lastPage,
			pagingInfo: pagingInfo,
		};
	}

	/** ページサイズリンク押下 */
	setPageSize(size: number): void {
		this.dataView.setRefreshHints({
			isFilterUnchanged: true
		});
		this.dataView.setPagingOptions({pageSize: size});
	}

	/** |◀ボタン押下*/
	gotoFirst(): void {
		if (!this.state.canGotoFirst) { return; }
		this.dataView.setPagingOptions({pageNum: 0});
	}

	/** ▶|ボタン押下 */
	gotoLast(): void {
		if (!this.state.canGotoLast) { return; }
		this.dataView.setPagingOptions({pageNum: this.state.pagingInfo.totalPages - 1});
	}

	/** ＜◀ボタン押下 */
	gotoPrev(): void {
		if (!this.state.canGotoPrev) { return; }
		this.dataView.setPagingOptions({pageNum: this.state.pagingInfo.pageNum - 1});
	}

	/** ▶＞ボタン押下 */
	gotoNext(): void {
		if (!this.state.canGotoNext) { return; }
		this.dataView.setPagingOptions({pageNum: this.state.pagingInfo.pageNum + 1});
	}

	/** 電球ボタン押下 */
	settingsExpandedChange(): void {
		this.settingsExpanded = !this.settingsExpanded;
	}

	/** ページャー状態更新 */
	private updatePager(): void {
		this.state = this.getNavState();
	}
}

declare interface PagerState {
	canGotoFirst: boolean;
	canGotoLast: boolean;
	canGotoPrev: boolean;
	canGotoNext: boolean;
	pagingInfo: PagingInfo;
}
declare interface PagingInfo {
	pageNum: number;
	pageSize: number;
	totalPages: number;
	totalRows: number;
}
