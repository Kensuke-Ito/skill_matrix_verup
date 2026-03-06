import {
	Component,
	OnInit,
	Input,
	OnDestroy,
	HostListener,
	Output,
	EventEmitter,
	ViewChild,
} from "@angular/core";
import { MuratecGridComponent } from "@app/components/utils/mrt-grid/muratec-grid.component";
import { SkillInputRow } from "@app/data/skill-input/skill-input-rowdata.model";
import { TranslateService } from "@ngx-translate/core";
import { SkillInputStatus } from "@app/data/skill-input/skill-input-status.model";
import { ColDef, GridOptions, GridApi, ColumnApi } from "ag-grid";
import { Subject } from "rxjs";
import { AgGridChkboxRendererComponent } from "@app/components/utils/ag-grid/ag-grid-chkbox-renderer/ag-grid-chkbox-renderer.component";
import { takeUntil } from "rxjs/operators";
import { CollaboGridComponent } from "@cfw/ui";

@Component({
	selector: "app-skill-input-grid",
	templateUrl: "./skill-input-grid.component.html",
	styleUrls: ["./skill-input-grid.component.css"],
})
export class SkillInputGridComponent implements OnInit, OnDestroy {
	/** 画面モードは評価者か？ */
	@Input() isEvaluator: boolean = false;
	/** 画面モードは過去参照か？ */
	@Input() isPast: boolean = false;
	/** ステータス */
	@Input() status: SkillInputStatus = undefined;
	/** 表データ */
	@Input() set gridData(gd: SkillInputRow[]) {
		this._gridData = gd;
		this.setData(gd);
	}

	@ViewChild("agGrid") agGrid: CollaboGridComponent;
	@Output()
	onOpenManualFileDialog: EventEmitter<SkillInputRow> = new EventEmitter<SkillInputRow>();

	private _gridData: SkillInputRow[] = [];
	/** カラムデータ */
	columns: MuratecGridComponent.ColumnDefinition<SkillInputRow>[];
	isResizing: boolean = false;
	rowClassRules;
	// ---------------------- ag-grid ---------------------
	/** GridColumn設定 */
	columnDefs: ColDef[] = [];
	/** Grid設定 */
	public gridOptions: GridOptions;
	public gridApi: GridApi;
	public gridColumnApi: ColumnApi;
	public gridReadySubject = new Subject();
	protected componentDestroyed$ = new Subject();
	// ---------------------- ag-grid ---------------------

	constructor(private translateService: TranslateService) {
		this.rowClassRules = {
			'effect-requiredFlg': function(params) { return params.node.data.requiredFlg == 1; }
		};
	}

	ngOnInit() {
		this.columnDefs = this.defineColumns();
		this.gridOptions = <GridOptions>{};
		this.gridOptions.headerHeight = 22;
		this.gridOptions.rowHeight = 25;
		this.gridOptions.enableColResize = true;
		this.gridOptions.frameworkComponents = {
			ChkBoxRenderer: AgGridChkboxRendererComponent,
		};
		this.setColDefs(this.columnDefs);

	}

	setColDefs(colDefs: ColDef[]) {
		this.gridOptions.columnDefs = colDefs;
		if (!!this.gridApi) {
			this.gridApi.setColumnDefs(colDefs);
			this.gridApi.sizeColumnsToFit();
		} else {
			this.gridReadySubject
				.pipe(takeUntil(this.componentDestroyed$))
				.subscribe((_) => {
					this.gridApi.setColumnDefs(colDefs);
					this.gridApi.sizeColumnsToFit();
				});
		}
	}

	onGridReady() {
		this.gridApi = this.gridOptions.api;
		this.gridColumnApi = this.gridOptions.columnApi;

		this.gridApi.hideOverlay();
		this.gridReadySubject.next();
	}

	public setData(datalist: Array<any>) {
		if (!!this.gridApi) {
			this.gridApi.setRowData(datalist);
			this.gridApi.sizeColumnsToFit();
		} else {
			this.gridReadySubject
				.pipe(takeUntil(this.componentDestroyed$))
				.subscribe((_) => {
					this.gridApi.setRowData(datalist);
					this.gridApi.sizeColumnsToFit();
				});
		}
	}

	/** ウィンドウ幅変更Event */
	@HostListener("window:resize", ["$event"])
	sizeChange(event) {
		if (this.gridApi) {
			setTimeout(() => {
				this.onResizeColumn(event);
			}, 100);
		}
	}

	async onResizeColumn(ev) {
		if (!this.isResizing) {
			this.isResizing = true;
			await this.resizeSleep();
			if (this.gridApi) {
				this.gridApi.sizeColumnsToFit();
			}
			this.isResizing = false;
		}
	}

	resizeSleep() {
		return new Promise((resolve) => setTimeout(resolve, 100));
	}

	public refreshCells() {
		if (!!this.gridApi) {
			this.gridApi.refreshCells();
		} else {
			this.gridReadySubject
				.pipe(takeUntil(this.componentDestroyed$))
				.subscribe((_) => {
					this.gridApi.refreshCells();
				});
		}
	}

	/** Columnデータの一括リロード */
	reloadColumns(fp?: boolean, forceStatusUpdate?: SkillInputStatus) {
		if (!!forceStatusUpdate) {
			this.status = forceStatusUpdate;
		}
		this.columnDefs = this.defineColumns(fp);
		this.setColDefs(this.columnDefs);
	}

	/** 描画更新 */
	updateData() {
		if (!!this.gridApi) {
			this.gridApi.redrawRows();
		} else {
			this.gridReadySubject
				.pipe(takeUntil(this.componentDestroyed$))
				.subscribe((_) => {
					this.gridApi.redrawRows();
				});
		}
	}

	/** ColDefs 作る */
	private defineColumns(forcePast?: boolean): ColDef[] {
		//forcePastがtrueの場合、強制的にチェックボックス編集を無効に
		const editorActive = this.createEvalution(
			forcePast != null ? forcePast : this.isPast
		);
		return [
			{
				headerName: this.translateService.instant(
					"skillInput.gridHeader.row.work"
				),
				headerTooltip: this.translateService.instant(
					"skillInput.gridHeader.row.work"
				),
				field: "workName",
				tooltipField: "workName",
				lockPosition: true,
				width: 150,
				headerClass: "slick-header-column",
				cellClass: "selectable-cell",
				toolTip: "<a>workName</a>",
				cellTooltip: "<a>workName</a>",
				cellTooltipShown: true,
			},
			{
				headerName: this.translateService.instant(
					"skillInput.gridHeader.row.pt"
				),
				headerTooltip: this.translateService.instant(
					"skillInput.gridHeader.row.pt"
				),
				field: "ptName",
				tooltipField: "ptName",
				lockPosition: true,
				width: 150,
				headerClass: "slick-header-column",
				cellClass: "selectable-cell",
			},
			{
				headerName: this.translateService.instant(
					"skillInput.gridHeader.row.skill"
				),
				headerTooltip: this.translateService.instant(
					"skillInput.gridHeader.row.skill"
				),
				field: "skillName",
				tooltipField: "skillName",
				lockPosition: true,
				width: 280,
				headerClass: "slick-header-column",
				cellClass: "selectable-cell",
			},
			{
				headerName: this.translateService.instant(
					"skillInput.gridHeader.row.detail"
				),
				headerTooltip: this.translateService.instant(
					"skillInput.gridHeader.row.detail"
				),
				field: "skillDetail",
				tooltipField: "skillDetail",
				lockPosition: true,
				width: 280,
				headerClass: "slick-header-column",
				cellClass: "selectable-cell",
			},
		
			{
				headerName: this.translateService.instant(
					"skillInput.gridHeader.row.init"
				),
				headerTooltip: this.translateService.instant(
					"skillInput.gridHeader.row.init"
				),
				field: "init",
				lockPosition: true,
				width: 100,
				headerClass: "slick-header-column",
				cellRendererFramework: AgGridChkboxRendererComponent,
				cellRendererParams: {
					active: editorActive[0],
					columnName: "init",
					onClick: (val) => {
						this.onClickCheckBox(val, "init");
					},
				},
			},
			{
				headerName: this.translateService.instant(
					"skillInput.gridHeader.row.target"
				),
				headerTooltip: this.translateService.instant(
					"skillInput.gridHeader.row.target"
				),
				field: "target",
				lockPosition: true,
				width: 100,
				headerClass: "slick-header-column",
				cellRendererFramework: AgGridChkboxRendererComponent,
				cellRendererParams: {
					active: editorActive[1],
					columnName: "target",
					onClick: (val) => {
						this.onClickCheckBox(val, "target");
					},
				},
			},
			{
				headerName: this.translateService.instant(
					"skillInput.gridHeader.row.result"
				),
				headerTooltip: this.translateService.instant(
					"skillInput.gridHeader.row.result"
				),
				field: "result",
				lockPosition: true,
				width: 100,
				headerClass: "slick-header-column",
				cellRendererFramework: AgGridChkboxRendererComponent,
				cellRendererParams: {
					active: editorActive[2],
					columnName: "result",
					onClick: (val) => {
						this.onClickCheckBox(val, "result");
					},
				},
			},
			{
				headerName: this.translateService.instant(
					"skillInput.gridHeader.row.training"
				),
				headerTooltip: this.translateService.instant(
					"skillInput.gridHeader.row.training"
				),
				field: "training",
				lockPosition: true,
				width: 100,
				headerClass: "slick-header-column",
				cellRendererFramework: AgGridChkboxRendererComponent,
				cellRendererParams: {
					active: editorActive[3],
					columnName: "training",
					onClick: (val) => {
						this.onClickCheckBox(val, "training");
					},
				},
			},
			{
				headerName: this.translateService.instant(
					"skillInput.gridHeader.row.vrTraining"
				),
				headerTooltip: this.translateService.instant(
					"skillInput.gridHeader.row.vrTraining"
				),
				field: "vrTraining",
				lockPosition: true,
				width: 100,
				headerClass: "slick-header-column",
				cellRendererFramework: AgGridChkboxRendererComponent,
				cellRendererParams: {
					active: editorActive[4],
					columnName: "vrTraining",
					onClick: (val) => {
						this.onClickCheckBox(val, "vrTraining");
					},
				},
			},
			{
				headerName: this.translateService.instant(
					"skillInput.gridHeader.row.manual"
				),
				headerTooltip: this.translateService.instant(
					"skillInput.gridHeader.row.manual"
				),
				field: "manual",
				lockPosition: true,
				width: 100,
				headerClass: "slick-header-column",
				cellRenderer: (params) => {
					const element = document.createElement("a");
					element.innerHTML = params.value;
					element.setAttribute(
						"style",
						"color:#557ebe; cursor:pointer;"
					);
					element.addEventListener("click", () => {
						this.onClickManualCell(params.data);
					});
					return element;
				},
			},
			{
				headerName: this.translateService.instant(
					"skillInput.gridHeader.row.skillRequired"
				),
				field: "requiredFlg",
				lockPosition: true,
				width: 100,		
				hide :true,
				headerClass: "slick-header-column",		
				//cellClass: 'rowCantEdit',
				cellStyle: { "text-align": "center",},
				// cellRendererFramework: AgGridChkboxRendererComponent,
				cellRenderer: params => {
                    let a = document.createElement('span')
                   // a.setAttribute('type', 'checkbox');
                    a.setAttribute("style", "cursor:pointer;margin: 2px 0 0;")
					//a.setAttribute('disabled', 'true');
					//a.setAttribute("style", "cursor:pointer;cursor:not-allowed;margin: 2px 0 0")
					
                    if (params.value) {
                        // a.setAttribute("checked", "true");
						a.className ="ag-icon ag-icon-checkbox-checked ag-disabled";
                    }
					else{
						a.className ="ag-icon ag-icon-checkbox-unchecked ag-disabled";
					}
                    return a;
                },
			},
		] as ColDef[];
	}

	/** ColDefで使うGridCheckBoxの活性制御 */
	createEvalution(iPst: boolean): boolean[] {
		if (!!iPst) {
			//過去参照
			return [false, false, false, false, false];
		} else {
			//現在参照
			if (!!this.isEvaluator) {
				return [
					this.status.stsCd == 1 || this.status.stsCd == 2,
					this.status.stsCd == 1 || this.status.stsCd == 2,
					this.status.stsCd == 3 || this.status.stsCd == 4,
					this.status.stsCd == 3 || this.status.stsCd == 4,
					this.status.stsCd == 3 || this.status.stsCd == 4,
				];
			} else {
				return [
					this.status.stsCd == 1,
					this.status.stsCd == 1,
					this.status.stsCd == 3,
					this.status.stsCd == 3,
					this.status.stsCd == 3,
				];
			}
		}
	}

	/** CheckBoxクリックイベント */
	onClickCheckBox(val, clmname) {
		val.rowData[clmname] = !val.rowData[clmname];
		this.updateData();
	}

	/** マニュアルセルクリック */
	onClickManualCell(val: SkillInputRow) {
		this.onOpenManualFileDialog.emit(val);
	}

	ngOnDestroy() {
		this.componentDestroyed$.next(true);
		this.componentDestroyed$.complete();
		if (this.gridReadySubject) {
			this.gridReadySubject.unsubscribe();
		}
	}
}
