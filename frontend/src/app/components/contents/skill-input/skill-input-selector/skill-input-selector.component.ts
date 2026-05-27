
import {take} from 'rxjs/operators';
import {
	Component,
	OnInit,
	Input,
	ViewChild,
	Output,
	EventEmitter,
} from "@angular/core";
import { SkillInputSelectorRawResponse } from "@app/data/skill-input/skill-input-selector-raw-response";
import { Mst } from "@app/data/mst";
import { MuratecGridComponent } from "@app/components/utils/mrt-grid/muratec-grid.component";
import { TranslateService } from "@ngx-translate/core";
import { MessageService } from "@cfw/service";

@Component({
	selector: "app-skill-input-selector",
	templateUrl: "./skill-input-selector.component.html",
	styleUrls: ["./skill-input-selector.component.css"],
})
export class SkillInputSelectorComponent implements OnInit {
	/** 評価者プルダウンデータ */
	@Input() set evalUserMstData(umd: Mst[]) {
		this.evalUserMstAryData = umd;
		this.evalUserMapData = new Map();
		this.evalUserMapData.set("", "");
		umd.forEach((v) => {
			this.evalUserMapData.set(v.name, v.id);
		});
	}
	/** 画面モードは評価者か？ */
	@Input() isEvaluator: boolean = false;
	/** 申請ボタンは押下可能か？ */
	@Input() set canPushApply(ca) {
		if (ca != this._canPushApply) {
			this._canPushApply = ca;
			if (!!this.grid) {
				this.grid.invalidate();
			}
		}
	}
	private _canPushApply: boolean = false;
	/** 評価者変更ボタンは押下可能か */
	@Input() set canPushChangeEval(ca) {
		if (ca != this._canPushChangeEval) {
			this._canPushChangeEval = ca;
			if (!!this.grid) {
				this.grid.invalidate();
			}
		}
	}
	private _canPushChangeEval: boolean = false;

	/** 承認ボタンは押下可能か */
	@Input() set canPushApprove(ca) {
		if (ca != this._canPushApprove) {
			this._canPushApprove = ca;
			if (!!this.grid) {
				this.grid.invalidate();
			}
		}
	}
	private _canPushApprove: boolean = false;

	/** 返却ボタンは押下可能か */
	@Input() set canPushRetract(ca) {
		if (ca != this._canPushRetract) {
			this._canPushRetract = ca;
			if (!!this.grid) {
				this.grid.invalidate();
			}
		}
	}
	private _canPushRetract: boolean = false;

	/** 表データ */
	@Input() gridData: SkillInputSelectorRawResponse[] = [];
	/** 中央Gridは変更されているか */
	@Input() isChangedGridData: boolean = false;

	@Output()
	selectRowData: EventEmitter<SkillInputSelectorRawResponse> = new EventEmitter<SkillInputSelectorRawResponse>();
	@Output()
	onApply: EventEmitter<
		[SkillInputSelectorRawResponse, boolean]
	> = new EventEmitter<[SkillInputSelectorRawResponse, boolean]>();
	@Output()
	onChangeEval: EventEmitter<
		[SkillInputSelectorRawResponse, boolean]
	> = new EventEmitter<[SkillInputSelectorRawResponse, boolean]>();
	@Output()
	onApprove: EventEmitter<
		[SkillInputSelectorRawResponse, boolean]
	> = new EventEmitter<[SkillInputSelectorRawResponse, boolean]>();
	@Output()
	onRetract: EventEmitter<
		[SkillInputSelectorRawResponse, boolean]
	> = new EventEmitter<[SkillInputSelectorRawResponse, boolean]>();

	/** Grid本体 */
	@ViewChild("grid") grid: MuratecGridComponent<
		SkillInputSelectorRawResponse,
		void
	>;

	/** 選択中のRowID */
	selectedRowId: number = -1;

	evalUserMapData: Map<string, string> = new Map();
	evalUserMstAryData: Mst[] = [];

	/** グループ開閉状態 */
	groupExpand: boolean[] = [false, false];

	/** カラムデータ */
	columns: MuratecGridComponent.ColumnDefinition<SkillInputSelectorRawResponse>[];

	/** Grid設定 */
	options = {
		editable: true,
		autoEdit: true,
		forceFitColumns: false,
		enableColumnReorder: false,
		enableColumnGroup: true,
		selectedCellCssClass: "",
		withPager: false,
	} as MuratecGridComponent.Option;

	/** 表のグループ L&Aとかクレーンとか */
	grouping = [
		{
			getter: "lcnm",
			aggregators: [
				new MuratecGridComponent.Group.Aggregator(
					MuratecGridComponent.Group.Aggregator.Type.Sum,
					"lcnm"
				),
			],
			displayTotalsRow: false,
		} as MuratecGridComponent.Group<SkillInputSelectorRawResponse>,
		{
			getter: "clsnm",
			aggregators: [
				new MuratecGridComponent.Group.Aggregator(
					MuratecGridComponent.Group.Aggregator.Type.Sum,
					"clsnm"
				),
			],
			displayTotalsRow: false,
		} as MuratecGridComponent.Group<SkillInputSelectorRawResponse>,
	];

	constructor(
		private translateService: TranslateService,
		private messageService: MessageService
	) {}

	ngOnInit() {
		this.columns = this.defineColumns();
		this.setGroupExpand();
		this.selectedRowId = -1;
	}

	onClickGrid(gd: any) {
		if (!!gd.item) {
			if (!gd.item.groupingKey) {
				if (gd.columnIndex < 1) {
					if (this.selectedRowId != gd.item.id) {
						if (this.isChangedGridData) {
							this.messageService
								.open(
									this.translateService.instant(
										"skillInput.skillInput"
									),
									this.translateService.instant(
										"message.Q002"
									),
									1,
									2
								).pipe(
								take(1))
								.subscribe((x) => {
									if (x == 0) {
										this.clickGrid(gd);
									}
								});
						} else {
							this.clickGrid(gd);
						}
					}
				}
			}
		}
	}

	clickGrid(gd: any) {
		this.selectedRowId = gd.item.id;
		this.selectRowData.emit(gd.item);
		this.grid.invalidate();
	}

	/** 更新処理が終わった後に疑似的にクリック処理を行う */
	clickGridEmulation(gd: SkillInputSelectorRawResponse) {
		this.selectedRowId = gd.id;
		this.selectRowData.emit(gd);
		this.grid.invalidate();
	}

	/** Valueの手動アップデート */
	updateRowValue() {
		if (!!this.grid) {
			this.grid.invalidate();
		}
	}

	canPushChangeEvalStatus(stsCd: number) {
		return stsCd == 1 || stsCd == 2 || stsCd == 3 || stsCd == 4;
	}
	canPushApplyStatus(stsCd: number) {
		return stsCd == 1 || stsCd == 3;
	}
	canPushApproveStatus(stsCd: number) {
		return stsCd == 1 || stsCd == 2 || stsCd == 3 || stsCd == 4;
	}
	canPushRetractStatus(stsCd: number) {
		return stsCd == 2 || stsCd == 4;
	}

	canChangeEvalUserPullDown(stsCd: number): boolean {
		if (!!this.isEvaluator) {
			return (
				this._canPushChangeEval && this.canPushChangeEvalStatus(stsCd)
			);
		} else {
			return this._canPushApply && this.canPushChangeEvalStatus(stsCd);
		}
	}

	/** カラムの設定 */
	private defineColumns(): MuratecGridComponent.ColumnDefinition<SkillInputSelectorRawResponse>[] {
		const groupNames = [
			this.translateService.instant("skillInput.gridHeader.grp.LC"),
		];
		let clmData = [
			{
				id: "mdlcd",
				field: "mdlnm",
				name: this.translateService.instant(
					"skillInput.gridHeader.row.model"
				),
				columnGroup: groupNames[0],
				width: 150,
				cellClassNameProvider: (itm) => {
					return itm.id == this.selectedRowId ? "selected" : "";
				},
				focusable: true,
			},
		] as any[];

		clmData.push({
			id: "evalsyain",
			field: "evalsyain",
			name: this.translateService.instant("skillInput.word.selectEval"),
			width: 180,
			columnGroup: groupNames[0],
			cellClassNameProvider: (itm) => {
				return itm.id == this.selectedRowId ? "selected" : "";
			},
			formatter: this.comboboxLikeFormatter(this.evalUserMstAryData),
			editor: MuratecGridComponent.Editor.ComboBox,
			cellFocusable: (item: SkillInputSelectorRawResponse) => {
				return this.canChangeEvalUserPullDown(Number(item.status));
			},
			onEditorApplied: this.onComboboxApplied.bind(this),
			editorCandidates: this.evalUserMapData,
		});

		if (!this.isEvaluator) {
			clmData.push({
				id: "apply",
				field: "evalsyain",
				cellClassNameProvider: (itm) => {
					return itm.id == this.selectedRowId ? "selected" : "";
				},
				formatter: this.buttonFormatter(
					this.translateService.instant("skillInput.btn.apply")
				),
				onButtonClick: (itm) => this.onButtonClicked(itm),
				focusable: false,
			});
		} else {
			clmData.push({
				id: "changeEvalUser",
				field: "evalsyain",
				cellClassNameProvider: (itm) => {
					return itm.id == this.selectedRowId ? "selected" : "";
				},
				formatter: this.buttonFormatter(
					this.translateService.instant(
						"skillInput.btn.changeEvalUser"
					)
				),
				onButtonClick: (itm) => this.onButtonClicked(itm),
				focusable: false,
			});
			clmData.push({
				id: "approval",
				field: "evalsyain",
				cellClassNameProvider: (itm) => {
					return itm.id == this.selectedRowId ? "selected" : "";
				},
				formatter: this.buttonFormatter(
					this.translateService.instant("word.approval")
				),
				onButtonClick: (itm) => this.onButtonClicked(itm),
				focusable: false,
			});
			clmData.push({
				id: "return",
				field: "evalsyain",
				cellClassNameProvider: (itm) => {
					return itm.id == this.selectedRowId ? "selected" : "";
				},
				formatter: this.buttonFormatter(
					this.translateService.instant("word.return")
				),
				onButtonClick: (itm) => this.onButtonClicked(itm),
				focusable: false,
			});
		}
		return clmData;
	}

	onComboboxApplied(val: any) {}

	/** GroupExpand(開閉部分)の状態を設定 */
	setGroupExpand() {
		this.groupExpand = [false, false];
	}

	/** ボタンクリック時 */
	onButtonClicked(val) {
		if (this.isChangedGridData && val.item.id != this.selectedRowId) {
			this.messageService
				.open(
					this.translateService.instant("skillInput.skillInput"),
					this.translateService.instant("message.Q002"),
					1,
					2
				).pipe(
				take(1))
				.subscribe((x) => {
					if (x == 0) {
						this.buttonClicked(val);
					}
				});
		} else {
			this.buttonClicked(val);
		}
	}

	/** ボタン処理 */
	buttonClicked(val) {
		if (this.isEvaluator) {
			switch (val.columnDef.id) {
				case "changeEvalUser":
					this.onChangeEval.emit([
						val.item,
						val.item.id == this.selectedRowId,
					]);
					break;
				case "approval":
					this.onApprove.emit([
						val.item,
						val.item.id == this.selectedRowId,
					]);
					break;
				case "return":
					this.onRetract.emit([
						val.item,
						val.item.id == this.selectedRowId,
					]);
					break;
				default:
					break;
			}
		} else {
			this.onApply.emit([val.item, val.item.id == this.selectedRowId]);
		}
	}

	/** セルフォーマッタ (コンボボックス) */
	private comboboxLikeFormatter(comboData: Mst[]) {
		return (rowIdx, cellIdx, value, column, item) => {
			const rd = comboData.find((v) => v.id == value);

			return `<div style="
					width: 100%;
					height: 100%;
					background-color: ${
						this.canChangeEvalUserPullDown(Number(item.status))
							? "white"
							: "#ccc"
					};
					border-style: solid;
					border-width: thin;
					padding: 0 5px;
					overflow:hidden;    
					border-color: black;
					margin-bottom: 1px;
					${
						rd
							? rd.name != null && rd.name != ""
								? ""
								: "color: #888;"
							: "color: #888;"
					}
					"
					>${
						rd
							? rd.name != null && rd.name != ""
								? rd.name
								: this.translateService.instant(
										"skillInput.placeholder.evalUser"
								  )
							: this.translateService.instant(
									"skillInput.placeholder.evalUser"
							  )
					}</div>`;
		};
	}

	/** セルフォーマッタ (テキスト) */
	private anyTextFormatter(text: string) {
		return (rowIdx, cellIdx, value, column, item) => {
			return text;
		};
	}

	/** セルフォーマッタ (各種ボタン) */
	private buttonFormatter(name: string) {
		return (rowIdx, cellIdx, value, column, item) => {
			var button =
				`<button class='btn btn-default w-100' type='button' ${
					!this.canChangeEvalUserPullDown(Number(item.status)) ||
					(!!this.isEvaluator
						? column.id == "changeEvalUser"
							? !this._canPushChangeEval ||
							  !this.canPushChangeEvalStatus(Number(item.status))
							: column.id == "approval"
							? !this._canPushApprove ||
							  !this.canPushApproveStatus(Number(item.status))
							: !this._canPushRetract ||
							  !this.canPushRetractStatus(Number(item.status))
						: !this._canPushApply ||
						  !this.canPushApplyStatus(Number(item.status))) 
					||
					
					(
						((value == null ||
						value == "")
						|| this.selectedRowId != item.id)
					)
					
						? "disabled=true"
						: ""
				} >` +
				name +
				"</button>";
			return button;
		};
	}
}
