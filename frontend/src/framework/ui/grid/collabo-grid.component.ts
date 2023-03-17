import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { Injectable } from '@angular/core';
//import { RowNode, GridOptions, IDatasource, DragAndDropService, ColumnController, Utils } from 'ag-grid/main';
import { AgRendererComponent } from 'ag-grid-angular/main';
import { GridApi, GridOptions } from "ag-grid/main";

import { Subject } from "rxjs/Subject";
import { takeUntil } from 'rxjs/operators';

import { UICore } from '../script';

import { environment } from 'environments/environment';

declare var $: any;

@Injectable()
export class CollaboGridService {
	toGridRowData = new Subject();
	public toGridRowData$ = this.toGridRowData.asObservable();
	deleteGridRow(rowData: any) {
		this.toGridRowData.next(rowData);
	}
}

@Component({
	selector: 'cfw-grid',
	templateUrl: './collabo-grid.component.html',
	styleUrls: ['collabo-grid.component.css'],
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class CollaboGridComponent extends UICore {
	dataList = [];
	dataListOrg = [];
	@Input() columnDefs;
	@Input() gridKey: string;
	@Input() isMulti: boolean = false;
	@Input() rowHeight: number = 100;
	@Input() draggable: boolean = false;
	@Input() suppressRowClickSelection: boolean = false;
	@Input() autoDeselect: boolean = true;
	@Input() useHeader: boolean = true;
	@Input() suppressMovableColumns: boolean = true;
	@Input() frameworkComponents;
	@Input() suppressColumnVirtualisation: boolean= false;
	private _pageSize: number = 100;
	@Input()
	set pageSize(size: number) {
		this._pageSize = size
		this.changePageSize(size);
	};
	get pageSize() {
		return this._pageSize;
	}
	private _isPagination: boolean = true;
	@Input() set isPagination(flag: boolean) {
		this._isPagination = flag;
		if (flag == true) {
			this.changePageSize(this.pageSize);
		}
		else {
			this.changePageSize(null);
		}
	}
	get isPagination() {
		return this._isPagination;
	}
	private _rowClassRules;
	@Input() set rowClassRules(x) { this._rowClassRules = x; }
	get rowClassRules() { return this._rowClassRules; }

	@Output() paginationChanged = new EventEmitter();
	@Output() rowClicked = new EventEmitter();
	@Output() rowDoubleClicked = new EventEmitter();
	@Output() rowSelected = new EventEmitter();
	@Output() rowDeSelected = new EventEmitter();
	@Output() rowNodeSelected = new EventEmitter();
	@Output() rowNodeDeSelected = new EventEmitter();
	@Output() cellEditingStopped = new EventEmitter();
	@Output() sortEnd = new EventEmitter();

	public gridReadySubject = new Subject();

	protected _defaultColDef;
	private _gridOptions = <GridOptions>{};

	public gridApi ;
	public gridColumnApi;

	get defaultColDef() { return this._defaultColDef; }
	get gridOptions() { return this._gridOptions; }

	bgStyle: string = "";

	dispNowPage: number = 0;
	dispMaxPage: number = 0;

	dispNowCntBef: number = 0;
	dispNowCntAft: number = 0;
	dispMaxCnt: number = 0;

	selectPageSize: number;
	@Input() pageSizes: number[] = [25, 50, 100];

	constructor() {
		super();
		const contextPath = environment.contextPath
			? environment.contextPath
			: "";
		this.bgStyle = `url(./assets/image/common/slickgrid-icon.png)`;
	}

	generateRowEvents(params) {
		if (!!this.draggable) {
			params.eRow.setAttribute("Text", params.node.data[this.gridKey]);
			params.eRow.draggable = true;
			params.eRow.ondragstart = event => {
				event.dataTransfer.setData("Text", event.target.attributes.Text.value);
			};
		}
	}

	//行クリック処理
	onGridRowClicked($event) {
		if (this.rowClicked) { this.rowClicked.emit($event.node.data); }
	}

	//行選択処理
	onGridRowSelected($event) {
		if (!!$event.node.selected) {
			if (this.rowSelected) { this.rowSelected.emit($event.node.data); }
			if (this.rowNodeSelected) { this.rowNodeSelected.emit($event); }
		} else {
			if (this.rowDeSelected) { this.rowDeSelected.emit($event.node.data); }
			if (this.rowNodeDeSelected) { this.rowNodeDeSelected.emit($event); }
		}
	}

	onRowDoubleClicked($event) {
		if (this.rowDoubleClicked) { this.rowDoubleClicked.emit($event.node.data); }
	}

	onPaginationChanged($event) {
		this.paginationChanged.emit();

		if (!!this.gridApi) {
			this.dispMaxPage = this.gridApi.paginationGetTotalPages();
			this.dispNowPage = this.gridApi.paginationGetCurrentPage() + 1;
			this.dispNowCntBef = (this.gridApi.paginationGetCurrentPage() * this.gridApi.paginationGetPageSize()) + 1;
			this.dispNowCntAft = this.dispMaxPage == this.dispNowPage ?
				this.gridApi.paginationGetRowCount()
				: (this.gridApi.paginationGetCurrentPage() + 1) * this.gridApi.paginationGetPageSize();
			this.dispMaxCnt = this.gridApi.paginationGetRowCount();
		} else {
			this.dispNowPage = 0;
			this.dispMaxPage = 0;
			this.dispNowCntBef = 0;
			this.dispNowCntAft = 0;
			this.dispMaxCnt = 0;
		}
	}

	onGridReady(params) {
		this._gridOptions = params;
		this.gridApi = params.api;
		this.gridColumnApi = params.columnApi;

		this.gridApi.hideOverlay();

		this.gridReadySubject.next();
	}

	//最初のページへ
	onFirstPage() {
		this.gridApi.paginationGoToFirstPage();
	}

	//前のページへ
	onPrevPage() {
		this.gridApi.paginationGoToPreviousPage();
	}

	//次のページへ
	onNextPage() {
		this.gridApi.paginationGoToNextPage();
	}

	//最後のページへ
	onLastPage() {
		this.gridApi.paginationGoToLastPage();
	}

	//ページサイズ変更
	changePageSize(size: number) {
		if (!!this.gridApi) {
			this.selectPageSize = size;
			this.gridApi.paginationSetPageSize(size);
		}
	}

	//データ設定
	public setData(datalist: Array<any>) {
		if (!!this.gridApi) {
			this.gridApi.setRowData(datalist);
		}
		else {
			this.gridReadySubject
				.pipe(takeUntil(this.componentDestroyed$))
				.subscribe(
					_ => {
						this.gridApi.setRowData(datalist);
					}
				);
		}
	}

	//選択状態解除
	public gridDeselect() {
		if (!!this.gridApi) {
			this.gridApi.deselectAll();
		}
	}

	public setAutoSizeColumns() {
		if (!!this.gridColumnApi) {
			var allColumnIds = [];
			this.gridColumnApi.getAllColumns().forEach(function (column) {
				allColumnIds.push(column.colId);
			});
			this.gridColumnApi.autoSizeColumns(allColumnIds);
		}
	}
	onCellEditingStopped($event) {
		this.cellEditingStopped.emit($event);
	}
}

@Component({
	selector: 'row-delete-content',
	template: '<a class="rowDelete" (click)="onDelete()">×</a>',
})
export class RowDeleteContentComponent implements AgRendererComponent {
	data;
	constructor(private CollaboGridService: CollaboGridService) { }

	agInit(params: any): void {
		this.data = params.data;
	}

	refresh(): boolean {
		return true;
	}

	onDelete() {
		this.CollaboGridService.deleteGridRow(this.data);
	}
}
