
import {delay, tap} from 'rxjs/operators';
import {
	AfterViewInit,
	Component,
	ElementRef,
	EventEmitter,
	Input,
	OnChanges,
	OnDestroy,
	OnInit,
	Output,
	Renderer2,
	SimpleChange,
	ViewChild,
} from "@angular/core";
import { GridPagerComponent } from "./grid-pager.component";
import { MuratecGridConfig } from "./muratec-grid-config";
import * as Rx from "rxjs";

// tslint:disable-next-line:no-any
declare var Slick: any;
import * as $ from "jquery";

@Component({
	selector: "app-muratec-grid",
	template: `
		<div #gridContainer class="grid-container" [hidden]="hidden">
			<div #grid class="muratec-grid"></div>
		</div>
		<app-grid-pager
			*ngIf="this.adjustedOptionsOf(this.options).withPager"
		></app-grid-pager>
	`,
	styleUrls: ["./muratec-grid.component.css"],
})
/**
 * MuratecGridComponent
 *  T - Gridで表示するデータ型
 *  U - フィルタ条件
 */
export class MuratecGridComponent<T, U>
	implements OnInit, OnChanges, AfterViewInit, OnDestroy {
	/** カラム定義 (必須) */
	@Input() columns: MuratecGridComponent.ColumnDefinition<T>[];
	@Input() grouping: MuratecGridComponent.Group<T>[];
	@Input() groupExpand: boolean[];

	/**
	 * フィルタリング条件
	 * true を返す要素を抽出する
	 */
	@Input() filter: (item: T, args: U) => boolean = (i, a) => true;

	/** フィルタリングパラメータ */
	@Input() filterData: U;

	/**
	 * 行データ
	 * ViewDataに設定される
	 */
	@Input() data: T[];
	/**
	 * 行を一意に決定する識別子として用いる data.id
	 */
	@Input() dataIdProperty = "id";
	@Input() options: MuratecGridComponent.Option;
	/**
	 * 表示状態が依存している要素.
	 * この要素の表示状態が非表示->表示に切り替わったときに再描画する。
	 */
	@Input() visibilityDependsOn: HTMLElement;
	/**
	 * 表示状態が依存している要素へのパス.
	 * この要素の表示状態が非表示->表示に切り替わったときに再描画する。
	 */
	@Input() visibilityDependsOnClosests: string[];

	@Output() userConfigUpdated = new EventEmitter<MuratecGridConfig>();
	@Output() selectedRowsChanged = new EventEmitter<T[]>();
	@Output() click = new EventEmitter<
		MuratecGridComponent.Event.ClickEvent<T>
	>();
	@Output() doubleClick = new EventEmitter<void>();

	// DataView Event
	@Output() rowCountChange = new EventEmitter<number>();

	@ViewChild("gridContainer") private elGridContainer: ElementRef;
	@ViewChild("grid") private elGrid: ElementRef;
	@ViewChild(GridPagerComponent) private pager: GridPagerComponent;

	hidden = false;

	private watchTargets;
	private watchTargetChanges: MutationObserver[];

	// tslint:disable-next-line:no-any
	private dataView: any;
	// tslint:disable-next-line:no-any
	private grid: any;

	// tslint:disable-next-line:no-any
	private groupItemMetadataProvider: any;
	// tslint:disable-next-line:no-any
	private checkboxSelector: any;

	private readonly defaultOption: MuratecGridComponent.Option = {
		forceFitColumns: true,
		editable: false,
		multiSelect: false,
		enableTextSelectionOnCells: true,
		enableCellNavigation: true,
		enableColumnReorder: true,
		syncColumnCellResize: true,
		autoHeight: false,
		fullWidthRows: true,
		rowHeight: 25,
		withPager: false,
		pageSize: 0,
		selectionModel: MuratecGridComponent.Option.SelectionModel.Row,
	} as MuratecGridComponent.Option;

	/**
	 * ColumnOptions を取得する
	 */
	public getColumnOptions(): MuratecGridComponent.ColumnDefinition<T>[] {
		return this.grid.getColumns();
	}

	/**
	 * 選択行データ を取得する
	 */
	public getSelectedRows(): T[] {
		return this.grid
			.getSelectedRows()
			.map((id) => this.dataView.getItem(id))
			.filter((row) => row); // データの無い行を除外
	}

	/** フィルタリング実行 */
	private applyFilter(): void {
		this.dataView.setFilterArgs(this.filterData);
		this.dataView.refresh();
		if (this.options.selectedRows) {
			this.grid.setSelectedRows(this.options.selectedRows);
		}
		this.invalidate();
	}

	/** 合計行 更新 */
	public refreshTotalRow() {
		if (!this.grid) {
			return;
		}
		this.dataView.refresh();
	}

	/** 再描画 (セル値) */
	public invalidate() {
		if (!this.grid) {
			return;
		}
		this.grid.invalidate();
	}

	/** 再描画 (セル値, サイズ) */
	public resize(): void {
		if (!this.grid) {
			return;
		}

		// TODO: 暫定対応
		// 親要素のサイズが算出されてから描画
		// 親要素がflex子要素のときに、
		// flexの計算をしてから、Gridのサイズ計算をさせるために、一旦Gridを非表示にする
		Rx.Observable.of({}).pipe(
			tap(() => {
				this.hidden = false;
			}),
			delay(50),
			tap(() => {
				this.hidden = false;
			}),
			delay(50),
			tap(() => {
				// Chrome だと エラーが起きることがある (PRマージされてない)
				// https://github.com/mleibman/SlickGrid/pull/1007
				// 続行して問題ないので エラーが出力されないようにする
				try {
					if ($(this.elGrid.nativeElement).is(":visible")) {
						this.grid.resizeCanvas();
					}
				} catch (e) {}

				this.createColumnGroup(this.grid, this.grid.getColumns());
			}),)
			.subscribe();
	}

	/**
	 * 補完した GridOptions を生成する
	 * @param option
	 */
	adjustedOptionsOf(
		option: MuratecGridComponent.Option
	): MuratecGridComponent.Option {
		const newOption = new MuratecGridComponent.Option();
		for (const key in this.defaultOption) {
			if (!this.defaultOption.hasOwnProperty(key)) {
				continue;
			}
			newOption[key] = this.defaultOption[key]; // デフォルト値のオブジェクト作成
		}
		for (const key in option) {
			if (!option.hasOwnProperty(key)) {
				continue;
			}
			newOption[key] = option[key]; // 引数の値で上書き
		}

		// ColumnGrouping
		if (newOption.enableColumnGroup) {
			newOption.createPreHeaderPanel = true;
			newOption.showPreHeaderPanel = true;
			newOption.preHeaderPanelHeight = 19; // TODO: ブラウザ依存なので算出して設定する
		}

		return newOption;
	}

	/**
	 * 補完した ColumnOptions を生成する
	 */
	private adjustedColumnsOf(
		columns: MuratecGridComponent.ColumnDefinition<T>[]
	): MuratecGridComponent.ColumnDefinition<T>[] {
		// 引数 columns のコピーを作成
		const cols = new Array<MuratecGridComponent.ColumnDefinition<T>>();
		columns.forEach((baseCol) => {
			const col = new MuratecGridComponent.ColumnDefinition();
			for (const key in baseCol) {
				if (!baseCol.hasOwnProperty(key)) {
					continue;
				}
				switch (key) {
					case "formatter":
						if (!baseCol.formatter) {
							continue;
						}
						col[key] = (row, cell, value, colDef, dataContext) => {
							// formatter の返り値が undefined の場合、'' とする
							const formattedValue = baseCol.formatter(
								row,
								cell,
								value,
								colDef,
								dataContext
							);
							return typeof formattedValue === "undefined"
								? ""
								: formattedValue;
						};
						break;
					default:
						col[key] = baseCol[key];
						break;
				}
			}
			cols.push(col);
		});

		// Checkbox Selector を使うカラムの定義を上書きする
		const newCols = new Array<MuratecGridComponent.ColumnDefinition<T>>();
		cols.forEach((col) => {
			if (col.checkboxSelector) {
				const def = this.checkboxSelector.getColumnDefinition();
				def.focusable = false; // Checkboxのセルはclickできないようにする
				def["headerCssClass"] = "checkbox-selector";
				newCols.push(def);
			} else {
				newCols.push(col);
			}
		});

		return newCols;
	}

	private setGrouping(groups: MuratecGridComponent.Group<T>[]) {
		if (!groups) {
			return;
		}

		const slickgridGroups = [];
		groups.forEach((group) => {
			if (!group.aggregators || group.aggregators.length < 1) {
				return;
			}

			const slickgridAggregators = [];
			group.aggregators.forEach((agg) => {
				let aggregator = null;
				switch (agg.type) {
					case MuratecGridComponent.Group.Aggregator.Type.Average:
						aggregator = new Slick.Data.Aggregators.Avg(agg.field);
						break;
					case MuratecGridComponent.Group.Aggregator.Type.Sum:
						aggregator = new Slick.Data.Aggregators.Sum(agg.field);
						break;
					case MuratecGridComponent.Group.Aggregator.Type.Min:
						aggregator = new Slick.Data.Aggregators.Min(agg.field);
						break;
					case MuratecGridComponent.Group.Aggregator.Type.Max:
						aggregator = new Slick.Data.Aggregators.Max(agg.field);
						break;
				}
				if (aggregator) {
					slickgridAggregators.push(aggregator);
				}
			});

			// SlickGridパラメータへの変換
			const slickgridGroup = {};
			Object.keys(group).forEach((key) => {
				if (key === "aggregators") {
					slickgridGroup[key] = slickgridAggregators;
				} else {
					slickgridGroup[key] = group[key];
				}
			});
			slickgridGroups.push(slickgridGroup);
		});
		this.dataView.setGrouping(slickgridGroups);
	}

	constructor(private renderer: Renderer2, private elSelf: ElementRef) {
		// Plugins
		this.groupItemMetadataProvider = new Slick.Data.GroupItemMetadataProvider();
		this.checkboxSelector = new Slick.CheckboxSelectColumn({
			cssClass: "checkbox-selector",
		});

		this.dataView = new Slick.Data.DataView({
			groupItemMetadataProvider: this.groupItemMetadataProvider,
			inlineFilters: true,
		});
	}

	ngOnInit(): void {
		const newCols = this.adjustedColumnsOf(this.columns);
		const newOption = this.adjustedOptionsOf(this.options);

		// Override getItemMetadata
		const superGetItemMetadata = this.dataView.getItemMetadata;
		this.dataView.getItemMetadata = (i) => {
			this.applyRowStyles(i);
			return this.createMetadata(i, superGetItemMetadata(i));
		};

		// 画面部品の生成
		this.grid = new Slick.Grid(
			this.elGrid.nativeElement,
			this.dataView,
			newCols,
			newOption
		);

		// Editor から フォーカス が外れたとき、変更を確定する
		// $(this.elGrid.nativeElement).on("blur", "select", () => {
		// 	Slick.GlobalEditorLock.commitCurrentEdit();
		// });

		$(this.elGrid.nativeElement).on("change", "select", () => {
			Slick.GlobalEditorLock.commitCurrentEdit();
		});

		// ********************************
		// Register Plugin
		// ********************************

		// Row Grouping
		this.grid.registerPlugin(this.groupItemMetadataProvider);

		// Checkbox Selector
		// このプラグインを有効にすると ダブルクリックが使えなくなる https://github.com/6pac/SlickGrid/issues/81
		// なので 使用する場合のみ有効にする
		// columns から checkboxSelector が指定されたカラムを探す (newCols には 独自オプション checkboxSelector が含まれていない)
		if (this.columns.find((col) => col.checkboxSelector)) {
			this.grid.registerPlugin(this.checkboxSelector);
		}

		// Tooltip
		if (newCols.find((col) => col.cellTooltip !== undefined)) {
			this.grid.registerPlugin(
				new MuratecGridComponent.Plugin.CellTooltip<T>(
					this.grid,
					this.elGrid,
					this.elGridContainer
				)
			);
		}

		// Row Grouping
		if (this.grouping) {
			this.setGrouping(this.grouping);
		}

		// Column Grouping
		if (newOption.enableColumnGroup) {
			this.createColumnGroup(this.grid, this.grid.getColumns());
		}

		if (this.groupExpand) {
			this.groupExpand.forEach((expand, level) => {
				(expand
					? this.dataView.expandAllGroups
					: this.dataView.collapseAllGroups)(level);
			});
		}

		// 行選択変更時
		this.grid.onSelectedRowsChanged.subscribe((e, args) => {
			// 行が一つでも選択されているときは class を付与する
			const selected = this.grid.getSelectedRows().length > 0;
			const selectedCssClass = "grid-row-selected";
			const elm = this.elSelf.nativeElement;
			if (selected) {
				if (!elm.classList.contains(selectedCssClass)) {
					this.renderer.addClass(elm, selectedCssClass);
				}
			} else {
				this.renderer.removeClass(elm, selectedCssClass);
				if (!elm.classList.length) {
					this.renderer.removeAttribute(elm, "class");
				}
			}

			this.selectedRowsChanged.emit(this.getSelectedRows());
		});

		// クリック時
		this.grid.onClick.subscribe((e, args) => {
			const gridClickEvent = new MuratecGridComponent.Event.ClickEvent<T>();
			gridClickEvent.columnDef = this.columns[args.cell];
			gridClickEvent.columnIndex = args.cell;
			gridClickEvent.rowIndex = args.row;
			gridClickEvent.item = this.dataView.getItem(args.row);

			this.click.emit(gridClickEvent);

			const event = e as Event;
			if (!event) {
				return;
			}

			const element = event.target as HTMLElement;
			if (!element) {
				return;
			}

			switch (element.tagName) {
				case "BUTTON":
					this.columns
						.filter((column) => {
							return (
								column.onButtonClick &&
								column.id ===
									this.grid.getColumns()[args.cell].id
							);
						})
						.forEach((column) => {
							column.onButtonClick(gridClickEvent);
						});
					break;
			}

			// チェックボックスっぽいやつの処理
			const clmData = this.grid.getColumns()[args.cell];
			if (["init", "target", "result"].indexOf(clmData.id) != -1) {
				//フォーカス可能なら編集可能と判断
				if (!!clmData.focusable && !!clmData.cellFocusable) {
					let ridx = this.data.findIndex((v: any) => {
						return v.id == (gridClickEvent.item as any).id;
					});
					if (ridx != -1) {
						this.data[ridx][clmData.id] = !this.data[ridx][
							clmData.id
						];
						this.invalidate();
					}
				}
			}
		});

		// ダブルクリック時
		this.grid.onDblClick.subscribe((e, args) => {
			this.doubleClick.emit();
		});

		// ソート時
		if (newCols && newCols.length > 0) {
			this.applyColumnsChange(newCols);
		}

		// DataView変更時 Grid再描画
		this.dataView.onRowCountChanged.subscribe((e, args) => {
			this.grid.updateRowCount();
			this.grid.resizeCanvas();
			this.rowCountChange.emit(args.current);
		});
		this.dataView.onRowsChanged.subscribe((e, args) => {
			this.grid.invalidateRows(args.rows);
			this.grid.resizeCanvas();
		});

		// 列グループの作成
		if (newOption.enableColumnGroup) {
			this.grid.onColumnsResized.subscribe(() => {
				this.createColumnGroup(this.grid, this.grid.getColumns());
			});
		}

		// 設定変更通知
		[
			this.grid.onColumnsResized, // カラム幅変更時
			this.grid.onColumnsReordered, // カラム順変更時
			this.dataView.onPagingInfoChanged, // ページサイズ変更時
		].forEach((event, index) => {
			event.subscribe(() => {
				this.userConfigUpdated.emit(this.getCurrentConfig());
			});
		});

		// 非表示-->表示 => 再描画
		this.watchVisibilityDependenciesToResize();

		// Pager 有無切替
		this.applyOption(newOption);

		// フィルタリング条件指定
		this.dataView.setFilter(this.filter);
		this.applyFilter();

		// 初期行数の通知
		this.rowCountChange.emit(this.dataView.getLength());

		// 行選択保持
		if (
			newOption.selectionModel ===
			MuratecGridComponent.Option.SelectionModel.Row
		) {
			this.dataView.syncGridSelection(this.grid, true);
		}

		if (this.data && this.dataIdProperty) {
			this.dataView.setItems(this.data, this.dataIdProperty);
		}

		this.selectCheckboxSelector(
			this.columns.find((col) => col.checkboxDefaultSelect) !== undefined
		);
	}

	watchVisibilityDependenciesToResize() {
		// 監視解除
		if (this.watchTargetChanges) {
			this.watchTargetChanges.forEach((change) => {
				change.disconnect();
			});
			this.watchTargetChanges = null;
		}

		// 監視対象確定
		this.watchTargets = [
			...(this.visibilityDependsOn ? [$(this.visibilityDependsOn)] : []),
			...(this.visibilityDependsOnClosests
				? this.visibilityDependsOnClosests.map((it) =>
						$(this.elGrid.nativeElement).closest(it)
				  )
				: []),
		];

		// 監視開始
		this.watchTargetChanges = this.watchTargets.map((target) => {
			return new MutationObserver((d1, d2) => {
				if ($(this.elGrid.nativeElement).is(":visible")) {
					this.grid.resizeCanvas();
				}
			});
		});

		this.watchTargetChanges.forEach((change, index) => {
			change.observe(this.watchTargets[index].get(0), {
				attributes: true,
				attributeFilter: ["style", "class"],
			});
		});
	}

	ngAfterViewInit(): void {
		if (this.pager) {
			this.pager.init(new Promise((resolve) => resolve(this.dataView)));
		}

		// 画面サイズ変更時の再描画
		$(window).resize(() => {
			if ($(this.elGrid.nativeElement).is(":visible")) {
				this.grid.resizeCanvas();
			}
		});

		this.grid.resizeCanvas();

		const newOption = this.adjustedOptionsOf(this.options);

		// 初期状態選択行 反映
		if (newOption.selectedRows) {
			this.grid.setSelectedRows(newOption.selectedRows);
		}
	}

	ngOnDestroy(): void {
		// 監視を解除
		if (this.watchTargetChanges) {
			this.watchTargetChanges.forEach((change) => change.disconnect());
		}
		this.grid.destroy();
	}

	ngOnChanges(changes: { [propName: string]: SimpleChange }): void {
		/**
		 * Input値に変更があったかどうか
		 */
		function isNewInput(change: SimpleChange): boolean {
			return (
				typeof change !== "undefined" &&
				change.previousValue !== change.currentValue
			);
		}

		if (!this.grid) {
			return;
		} // grid生成後のみ処理継続

		const newOption = this.adjustedOptionsOf(this.options);
		const newCols = this.adjustedColumnsOf(this.columns);

		// Row Grouping
		if (isNewInput(changes["grouping"])) {
			this.setGrouping(this.grouping);
		}

		if (this.groupExpand) {
			this.groupExpand.forEach((expand, level) => {
				(expand
					? this.dataView.expandAllGroups
					: this.dataView.collapseAllGroups)(level);
			});
		}

		// columns の反映
		if (isNewInput(changes["columns"])) {
			this.grid.setColumns(newCols);
		}

		// 行選択状態を復元するために、現在の選択状態を保持
		const selectedRowIndices: number[] = this.grid.getSelectedRows();

		// data, dataIdProperty の反映
		if (
			isNewInput(changes["data"]) ||
			isNewInput(changes["dataIdProperty"])
		) {
			// data 反映
			if (this.data || this.dataIdProperty) {
				// 「取説完成図書」不具合対策で一旦空にする
				this.dataView.setItems([], this.dataIdProperty);
				this.dataView.setItems(this.data, this.dataIdProperty);
			}

			// 行選択イベントを飛ばすために、データ反映してから 選択状態を設定する

			// Checkbox 選択状態
			this.selectCheckboxSelector(
				this.columns.find((col) => col.checkboxDefaultSelect) !==
					undefined
			);

			// 初期状態での選択行
			if (newOption.selectedRows) {
				this.grid.setSelectedRows(newOption.selectedRows);
			}
		}

		// columns の反映
		if (isNewInput(changes["columns"])) {
			this.applyColumnsChange(newCols);

			// 設定変更通知
			this.userConfigUpdated.emit(this.getCurrentConfig());

			// カラム定義変更時、データが変更されていない場合は、行選択状態を復元する
			if (!isNewInput(changes["data"])) {
				this.grid.setSelectedRows(selectedRowIndices);
			}

			this.resize();
		}

		// filterの反映
		if (isNewInput(changes["filter"])) {
			this.dataView.setFilter(this.filter);
		}

		// filterDataの反映
		if (isNewInput(changes["filterData"])) {
			this.applyFilter();
		}

		// options の反映
		if (isNewInput(changes["options"])) {
			this.grid.setOptions(newOption);
			this.applyOption(newOption);
		}

		// Column Grouping 再作成
		if (newOption.enableColumnGroup) {
			this.createColumnGroup(this.grid, this.grid.getColumns());
		}

		// ソート状態の復元
		this.dataView.reSort();

		// 非表示-->表示 => 再描画
		if (
			changes["visibilityDependsOn"] ||
			changes["visibilityDependsOnClosests"]
		) {
			this.watchVisibilityDependenciesToResize();
		}
	}

	/** Pager有無 切替 */
	private togglePager(withPager: boolean): void {
		if (withPager) {
			// Pager 有り => Pager 領域を広げる
			this.renderer.setStyle(
				this.elGridContainer.nativeElement,
				"height",
				`calc(100% - ${MuratecGridComponent.PAGER_HEIGHT_PX}px)`
			);
		} else {
			// Pager 無し => Pager 領域を消す
			this.renderer.setStyle(
				this.elGridContainer.nativeElement,
				"height",
				"100%"
			);
		}
	}

	private applyColumnsChange(
		columns: MuratecGridComponent.ColumnDefinition<T>[]
	): void {
		// ソート
		this.grid.onSort.subscribe((e, args) => {
			const comparer = (a, b) => {
				// カラム定義取得
				const columnDef = columns.find(
					(col) => col.id === args.sortCol.id
				);

				// ソート設定優先順位: sortComparer > sortType > default

				// sortComparer
				if (columnDef && columnDef.sortComparer) {
					return columnDef.sortComparer(a, b, args) ? 1 : -1;
				}

				// sortType
				if (columnDef && typeof columnDef.sortType !== "undefined") {
					switch (columnDef.sortType) {
						case MuratecGridComponent.ColumnDefinition.SortType
							.Numeric:
							const aVal = a[args.sortCol.field];
							const bVal = b[args.sortCol.field];
							if (aVal === undefined || aVal === null) {
								return -1;
							}
							if (bVal === undefined || bVal === null) {
								return 1;
							}
							return aVal - 0 > bVal - 0 ? 1 : -1;
						case MuratecGridComponent.ColumnDefinition.SortType
							.Boolean:
							// true, false の順番を 昇順とする
							const aNum = a[args.sortCol.field] ? 0 : 1;
							const bNum = b[args.sortCol.field] ? 0 : 1;
							return aNum > bNum ? 1 : -1;
					}
				}

				// デフォルトでは 文字列として比較
				const aStr = a[args.sortCol.field];
				const bStr = b[args.sortCol.field];
				if (aStr === undefined || aStr === null) {
					return -1;
				}
				if (bStr === undefined || bStr === null) {
					return 1;
				}
				return a[args.sortCol.field] + "" > b[args.sortCol.field] + ""
					? 1
					: -1;
			};
			this.dataView.sort(comparer, args.sortAsc);
		});
	}

	private applyOption(option: MuratecGridComponent.Option): void {
		if (!option) {
			return;
		}

		// 拡張GridOptionの反映
		const doNothingSelectionModel = {
			init: function (grid) {},
			destroy: function () {},
			onSelectedRangesChanged: new Slick.Event(),
			setSelectedRanges: function () {},
		};
		this.grid.setSelectionModel(
			option.selectionModel ===
				MuratecGridComponent.Option.SelectionModel.Cell
				? new Slick.CellSelectionModel()
				: option.selectionModel ===
				  MuratecGridComponent.Option.SelectionModel.Row
				? new Slick.RowSelectionModel()
				: option.selectionModel ===
				  MuratecGridComponent.Option.SelectionModel.DoNothing
				? doNothingSelectionModel
				: doNothingSelectionModel
		);

		// Pager 有無切替
		this.togglePager(option.withPager);

		// ページサイズ
		if (option.pageSize) {
			this.dataView.setPagingOptions({
				pageSize: option.pageSize,
			});
		}
	}

	private getCurrentConfig(): MuratecGridConfig {
		const config = new MuratecGridConfig();

		config.columns = (this.grid.getColumns() as MuratecGridComponent.ColumnDefinition<T>[]).map(
			(def) => {
				return {
					id: def.id,
					width: def.width,
				} as MuratecGridConfig.ColumnConfig;
			}
		);
		config.pageSize = this.dataView.getPagingInfo().pageSize;
		return config;
	}

	/**
	 * ColumnDefinition.cellClassNameProvider で設定したスタイルを反映する。
	 * grid.getItemMetaData 実行時に(行評価毎に)呼び出させ、grid.setCellCssStyles でセルに CssClass を付与する。
	 * @param rowIndex
	 */
	private applyRowStyles(rowIndex: number) {
		const item = this.dataView.getItem(rowIndex); // 行データ

		// rowStyles :=
		// {
		//   <rowIndex>: <colStyles>
		// {
		//
		// colStyles :=
		// {
		//   <columnId>: "classname"
		// }
		//
		// rowIndex := Index of row (0..n)
		// columnId := Id of column (text)
		//
		// Ref: https://github.com/6pac/SlickGrid/wiki/Slick.Grid#setCellCssStyles

		// Example
		// rowStyles = {
		//   0: {
		//     hitpoint: "text-danger"
		//   },
		//   1: {
		//     magicpoint: "text-danger"
		//   }
		// }

		const rowStyles = {};
		const colStyles = {};

		this.columns
			.filter((col) => col.cellClassNameProvider)
			.forEach((col) => {
				colStyles[col.id] = col.cellClassNameProvider(item);
			});
		rowStyles[rowIndex] = colStyles;

		this.grid.setCellCssStyles(`rowstyle_${rowIndex}`, rowStyles);
	}
	/**
	 * grid.getItemMetaData 実行時に返すmetadataを作成する
	 * 各セルごとのfocusableを設定する
	 * @param rowIndex
	 * @param metadata 行単位の元のmetadata
	 */
	private createMetadata(rowIndex: number, metadata) {
		const item = this.dataView.getItem(rowIndex);

		// Group行の場合はfocusableをfalseにしてreturn
		if (item && item.rows && item.rows instanceof Array) {
			metadata.focusable = false;
			return metadata;
		}
		this.columns.forEach((col, index) => {
			if (!col.cellFocusable) {
				return;
			}
			if (!metadata) {
				metadata = {};
			}
			if (!metadata.columns) {
				metadata.columns = {};
			}
			metadata.columns[col.id] = { focusable: col.cellFocusable(item) };
		});
		return metadata;
	}

	/**
	 * 列グループを作成する
	 * @param grid Slick.Grid
	 * @param columns カラム定義. 列グループ横幅の算出に使用するので、現時点での各カラム横幅(width)が格納されている必要がある.
	 */
	createColumnGroup(
		// tslint:disable-next-line:no-any
		grid: any,
		columns: MuratecGridComponent.ColumnDefinition<T>[]
	) {
		// カラム定義 に 列グループ が指定されていない場合は 作成しない
		if (!columns.find((col) => !!col.columnGroup)) {
			return;
		}

		const $preHeaderPanel = $(grid.getPreHeaderPanel())
			.empty()
			.addClass("slick-header-columns")
			.css("left", "-1000px")
			.css("min-width", grid.getHeadersWidth())
			.width(grid.getHeadersWidth());
		$preHeaderPanel.parent().addClass("slick-header");

		const headerColumnWidthDiff = grid.getHeaderColumnWidthDiff();

		let $header;
		let lastColumnGroup = "";
		let widthTotal = 0; // グループ毎の横幅

		for (let i = 0; i < columns.length; i++) {
			const m = columns[i];
			// 1列目 || n-1列目と同じグループ
			if (i < 1 || lastColumnGroup !== m.columnGroup) {
				// 列グループ要素の作成
				widthTotal = m.width;
				$header = $(
					'<div class="ui-state-default slick-header-column" />'
				)
					.html(
						`<span class="slick-column-name">${
							m.columnGroup || ""
						}</span>`
					)
					.width(m.width - headerColumnWidthDiff)
					.appendTo($preHeaderPanel);
			} else {
				// グループ横幅の更新
				widthTotal += m.width;
				$header.width(widthTotal - headerColumnWidthDiff);
			}
			lastColumnGroup = m.columnGroup;
		}
	}

	/**
	 * CheckboxSelector の選択状態を設定する
	 * @param select true: 選択, false: 非選択
	 */
	public selectCheckboxSelector(select: boolean) {
		const checkbox = this.elGrid.nativeElement.querySelectorAll(
			".slick-header-column.checkbox-selector > .slick-column-name > input"
		);
		if (!checkbox.length) {
			return;
		}

		// データが空の場合は 選択しない
		if (!this.data) {
			return;
		}

		// ヘッダ チェック状態
		checkbox[0].checked = select;
		// 行 チェック状態
		this.grid.setSelectedRows(
			select ? this.data.map((v, index) => index) : []
		);
	}
}

export namespace MuratecGridComponent {
	/** Pager 縦幅(px) */
	export const PAGER_HEIGHT_PX = 32;

	// tslint:disable-next-line:no-any
	export class ColumnDefinition<T extends any> {
		// SlickGrid's Column-Options (https://github.com/mleibman/SlickGrid/wiki/Column-Options)

		// public asyncPostRender: any;
		// public behavior: any;
		// public cannotTriggerInsert: any;
		public cssClass: string;
		public defaultSortAsc: boolean;
		public editor: any;
		public field: string;
		public focusable: boolean;
		/**
		 * @param row {number} - 行番号
		 * @param cell {number} - 列番号(0..n)
		 * @param value {any} - フィールド値
		 * @param columnDef {any} - カラム定義
		 * @param dataContext {any} - 行データ
		 */
		public formatter: (row, cell, value, columnDef, dataContext) => string;
		/**
		 * <Grouping> 集約行の書式
		 * 集約結果は totals[集約種別][列id] に格納されている.
		 * ex) 列piyoの合計値: totals.sum.piyo
		 * ※ Group.aggreators に (Sum, 'piyo) を指定しておく必要がある.
		 *
		 * @param totals {any} - 集約結果
		 * @param columnDef ColumnDefinition<T> - 列定義
		 */
		public groupTotalsFormatter: (
			totals,
			columnDef: ColumnDefinition<T>
		) => string;
		public headerCssClass: string;
		public id: string;
		public maxWidth: number;
		public minWidth: number;
		public name: string;
		public rerenderOnResize: boolean;
		public resizable: boolean;
		public selectable: boolean;
		public sortable: boolean;
		public toolTip: string;
		public width: number;

		// Extended Options

		public sortType: MuratecGridComponent.ColumnDefinition.SortType;
		/**
		 * ソート独自定義
		 * @param a {any} 比較対象a
		 * @param b {any} 比較対象b
		 * @return a > b の場合 true, さもなくば false
		 */
		public sortComparer: (
			a: T,
			b: T,
			args: {
				multiColumnSort: boolean;
				sortCol: MuratecGridComponent.ColumnDefinition<T>;
				sortCols: Object[];
				sortAsc: boolean;
			}
		) => boolean;

		/**
		 * セルへの class 付与
		 * @param item {any} 行データ
		 * @return class名 付けない場合は ''
		 */
		public cellClassNameProvider: (item: T) => string;

		/** ボタン押下処理
		 *  セル内にある button要素 のクリックイベントにより発火する.
		 */
		public onButtonClick: (
			event: MuratecGridComponent.Event.ClickEvent<T>
		) => void;

		/**
		 * 列グループ名.
		 * 列グループ表示を有効にするには Option.enableColumnGroup = true を指定してください。
		 */
		public columnGroup: string;

		/**
		 * Editor 活性
		 * 行データにより Editor の表示/非表示 を切り替える場合に指定する.
		 * true が返却される時に Editor が表示され、false の場合は formatter により表示される.
		 * [注意] formatter への引数 row, cell には 実装の都合上 null が渡されます!
		 */
		public editorActive: (row: T) => boolean;

		/**
		 * Checkbox による行選択
		 * true を指定されたカラムは、行選択のためのチェックボックスとして使用されます。
		 * field値 は表示されません。
		 */
		public checkboxSelector: boolean;

		/**
		 * Checkbox 初期選択状態
		 * (checkboxSelector オプションにより チェックボックスとして使用するカラムに対して有効)
		 */
		public checkboxDefaultSelect: boolean;

		/**
		 * Editor 選択肢.
		 * 選択肢がカラムで共通の場合に指定する.
		 */
		public editorCandidates: Map<string, string>;

		/**
		 * Editor 選択肢フィールド名.
		 * 選択肢がデータによって異なる場合に、選択肢として使用するフィールドを指定する.
		 * フィールド型は Map<string, string> である必要がある.
		 */
		public editorCandidatesField: string;

		/**
		 * Editor クラス指定
		 * 付与する cssClass を指定する.
		 */
		public editorStyler: (item: T) => string;

		/**
		 * Editor 入力値変換
		 * 入力確定時における 入力値 から データ値 への変換処理.
		 * 指定しない場合、文字列として そのまま格納される
		 */
		public editorSerializer: (string) => any; // tslint:disable-line:no-any

		/**
		 * Editor バリデータ
		 */
		public editorValidator: (item: T) => boolean;

		/**
		 * Editor 値変更時コールバック
		 */
		public onEditorApplied: (item: T) => void;

		/** Tooltip */
		public cellTooltip: (item: T) => HTMLElement;

		/** Tooltip 表示条件 */
		public cellTooltipShown: (item: T) => boolean;

		/**  セルのfocus可否（列で指定できない場合） */
		public cellFocusable: (row: T) => boolean;
	}

	export namespace ColumnDefinition {
		export enum SortType {
			Numeric,
			Boolean,
		}
	}

	export class Option {
		// SlickGrid's Grid-Options (https://github.com/mleibman/SlickGrid/wiki/Grid-Options)

		public asyncEditorLoading: boolean;
		public asyncEditorLoadDelay: number;
		public asyncPostRenderDelay: number;
		public autoEdit: boolean;
		public autoHeight: boolean;
		public cellFlashingCssClass: string;
		public cellHighlightCssClass: string;
		// public dataItemColumnValueExtractor: any;
		public defaultColumnWidth: number;
		public editable: boolean;
		// public editCommandHandler: any;
		// public editorFactory: any;
		// public editorLock: any;
		// public enableAddRow: boolean;
		public enableAsyncPostRender: boolean;
		public enableCellNavigation: boolean;
		public enableColumnReorder: boolean;
		public enableTextSelectionOnCells: boolean;
		public explicitInitialization: boolean;
		public forceFitColumns: boolean;
		public forceSyncScrolling: boolean;
		// public formatterFactory: any;
		/** Will expand the table row divs to the full width of the container, table cell divs will remain aligned to the left */
		public fullWidthRows: boolean;
		public headerRowHeight: number;
		// public leaveSpaceForNewRows: boolean;
		public multiColumnSort: boolean;
		public multiSelect: boolean;
		public rowHeight: number;
		public selectedCellCssClass: string;
		public showHeaderRow: boolean;
		public syncColumnCellResize: boolean;
		public topPanelHeight: number;
		public createPreHeaderPanel: boolean;
		public showPreHeaderPanel: boolean;
		public preHeaderPanelHeight: number;

		// Extended Options

		/**
		 * Enable column grouping by ColumnDefinition.columnGroup.
		 * This is a shorthand for { createPreHeaderPanel=true, showPreHeaderPanel=true, preHeaderPanelHeight=19 }.
		 */
		public enableColumnGroup: boolean;
		/** ページャ有無 */
		public withPager: boolean;
		/** ページサイズ */
		public pageSize: number;
		/** 要素選択方式 */
		public selectionModel: Option.SelectionModel;
		/** 初期状態選択行 */
		public selectedRows: number[];
	}

	export namespace Option {
		export enum SelectionModel {
			/** セル選択 */ Cell,
			/** 行選択 */ Row,
			/** 選択不可 */ DoNothing,
		}
	}

	export class Group<T> {
		public getter: string;
		/**
		 * 集約行の書式
		 * (default: 集約に用いた値)
		 * @group
		 * @return 集約行に表示する文字列
		 */
		public formatter: (group: Group.Aggregation<T>) => string;
		/**
		 * ソート順序
		 * @return -1 (a<b), 0 (a==b), 1 (a<b)
		 */
		public comparer: (a: T, b: T) => number;
		public aggregators: Group.Aggregator[];
		/** 子要素を閉じた状態で表示 */
		public collapsed = true;
		/** グループを閉じている場合に、集約行を表示する */
		public aggregateCollapsed = false;
		/** ??? */
		public aggregateChildGroups = true;
		/** ??? */
		public aggregateEmpty = true;
		/** 集約行を表示する */
		public displayTotalsRow = true;
		public lazyTotalsCalculation = true;
	}

	export namespace Group {
		export class Aggregation<T> {
			collapsed: number;
			count: number;
			groupingKey: string;
			groups: Aggregation<T>[];
			level: number;
			rows: T[];
			selectChecked: boolean;
			title: string;
			totals: {
				avg: any; // tslint:disable-line
				sum: any; // tslint:disable-line
				min: any; // tslint:disable-line
				max: any; // tslint:disable-line
			};
			value: string;
		}

		export class Aggregator {
			constructor(
				public type: Group.Aggregator.Type,
				public field: string
			) {}
		}

		export namespace Aggregator {
			export enum Type {
				Average,
				Min,
				Max,
				Sum,
			}
		}
	}

	export namespace Event {
		export class ClickEvent<T> {
			columnDef: MuratecGridComponent.ColumnDefinition<T>;
			columnIndex: number;
			rowIndex: number;
			item: T;
		}
	}

	export namespace Editor {
		/**
		 * コンボボックス
		 * @param args
		 */
		export class ComboBox<T> {
			private column: ColumnDefinition<T>;
			private container: HTMLElement;
			private item: T;

			private active = true;
			private $combobox;
			private defaultValue;
			private candidates: Map<string, string>;

			constructor(args: {
				// column definition object
				column: ColumnDefinition<T>;
				/** DOM-object for cell container */
				container: any; // tslint:disable-line:no-any
				/** grid instance */
				grid: any; // tslint:disable-line:no-any
				/** object describing grid position */
				gridPosition: any; // tslint:disable-line:no-any
				/** data item for edited row */
				item: T;
				/** object describing cell position */
				position: any; // tslint:disable-line:no-any
				/** grid method to discard changes */
				cancelChanges: any; // tslint:disable-line:no-any
				/** grid method to store changes */
				commitChanges: any; // tslint:disable-line:no-any
			}) {
				//console.log("ComboBox#constructor");
				this.column = args.column;
				this.container = args.container;
				this.item = args.item;

				this.init();
			}

			init() {
				//console.log("ComboBox#init");

				if (
					this.column.editorActive &&
					!this.column.editorActive(this.item)
				) {
					this.active = false;

					if (this.column.formatter) {
						// フォーマット済文字列生成
						const formattedString = this.column.formatter(
							null,
							null,
							this.item[this.column.field],
							this.column,
							this.item
						);
						const $element = $(formattedString);
						if ($element.length) {
							// HTML文字列
							$element.appendTo(this.container);
						} else {
							// 非HTML文字列
							$(this.container).html(formattedString);
						}
					} else {
						$(this.container).html(this.item[this.column.field]);
					}

					return;
				}

				// 選択肢の取得
				this.candidates = this.column.editorCandidatesField
					? this.item[this.column.editorCandidatesField]
					: this.column.editorCandidates;

				if (!this.candidates) {
					console.warn(
						'To use ComboBox, "editorCandidates" or "editorCandidatesField" should be specified. ' +
							'If both are specified, "editorCandidatesField" will be used.',
						{
							editorCandidates: this.column.editorCandidates,
							editorCandidatesField: this.column
								.editorCandidatesField,
							item: this.item,
						}
					);
					return;
				}

				this.$combobox = $("<select></select>");
				this.$combobox.width("100%");

				this.candidates.forEach((v, k) => {
					const option = $(`<option value="${v}">${k}</option>`);
					option.appendTo(this.$combobox);
				});

				// style
				if (this.column.editorStyler) {
					this.$combobox.addClass(
						this.column.editorStyler(this.item)
					);
				}

				this.$combobox.appendTo(this.container);
				this.$combobox.focus().select();
			}

			destroy() {
				if (!this.active) {
					return;
				}

				//console.log("ComboBox#destroy");
			}

			focus() {
				if (!this.active) {
					return;
				}

				//console.log("ComboBox#focus");
			}

			isValueChanged() {
				if (!this.active) {
					return;
				}

				//console.log("ComboBox#isValueChanged");
				return (
					!(
						this.$combobox.val() === "" && this.defaultValue == null
					) && this.$combobox.val() !== this.defaultValue
				);
			}

			serializeValue() {
				if (!this.active) {
					return;
				}

				//console.log("ComboBox#serializeValue");
				if (this.column.editorSerializer) {
					return this.column.editorSerializer(this.$combobox.val());
				}
				return this.$combobox.val();
			}

			loadValue(item) {
				if (!this.active) {
					return;
				}

				//console.log("ComboBox#loadValue", item);
				this.defaultValue = item[this.column.field];
				this.$combobox.val(this.defaultValue);
				this.$combobox[0].defaultValue = this.defaultValue;
			}

			applyValue(item, state) {
				if (!this.active) {
					return;
				}

				//console.log("ComboBox#applyValue", item);
				//console.log("ComboBox#applyValue", state);
				item[this.column.field] = state;

				if (this.column.onEditorApplied) {
					this.column.onEditorApplied(item);
				}
			}

			validate() {
				if (!this.active) {
					return;
				}

				//console.log("ComboBox#validate");

				const isValid = this.column.editorValidator
					? this.column.editorValidator(this.item)
					: true;

				return {
					valid: isValid,
					msg: null,
				};
			}

			hide() {
				if (!this.active) {
					return;
				}
				//console.log("ComboBox#hide");
			}

			show() {
				if (!this.active) {
					return;
				}
				//console.log("ComboBox#show");
			}

			position(position) {
				if (!this.active) {
					return;
				}
				//console.log("ComboBox#position", position);
			}
		}
	}

	export namespace Plugin {
		export class CellTooltip<T> {
			$grid: any; // tslint:disable-line:no-any
			$tooltip: any; // tslint:disable-line:no-any

			constructor(
				private grid: any, // tslint:disable-line:no-any
				private gridElement: ElementRef,
				private containerElement: ElementRef
			) {}

			/**
			 * @param grid Slick.Grid
			 */
			init(grid: any) {
				// tslint:disable-line:no-any
				// Create tooltip
				this.$tooltip = $("<div></div>");
				this.$tooltip.addClass("grid-cell-tooltip");
				this.$tooltip.appendTo($("body"));

				this.$grid = $(this.gridElement.nativeElement);
				this.$grid.mouseover((event: MouseEvent) =>
					this.calcTooltipPosition(event)
				);
				this.$grid.mousemove((event: MouseEvent) =>
					this.calcTooltipPosition(event)
				);

				this.grid.onMouseEnter.subscribe(
					this.handleMouseEnter.bind(this)
				);
				this.grid.onMouseLeave.subscribe(
					this.handleMouseLeave.bind(this)
				);
			}

			destroy() {
				this.$tooltip.remove();
				this.grid.onMouseEnter.unsubscribe(
					this.handleMouseEnter.bind(this)
				);
				this.grid.onMouseLeave.unsubscribe(
					this.handleMouseLeave.bind(this)
				);
			}

			private handleMouseEnter(event: Event) {
				const cell = this.grid.getCellFromEvent(event);
				if (!cell) {
					return;
				}

				const column = this.grid.getColumns()[
					cell.cell
				] as ColumnDefinition<T>;
				if (!column.cellTooltip) {
					return;
				}

				// create tooltip content
				const item = this.grid.getDataItem(cell.row);
				if (column.cellTooltipShown && !column.cellTooltipShown(item)) {
					return;
				}
				this.$tooltip.empty(); // ツールチップ初期化
				this.$tooltip.append(column.cellTooltip(item));
				this.$tooltip.addClass("visible");
			}

			private handleMouseLeave(event: Event) {
				// clear tooltip
				this.$tooltip.empty();
				this.$tooltip.removeClass("visible");
			}

			/** ツールチップの位置設定 */
			private calcTooltipPosition(event: MouseEvent) {
				if (!this.$tooltip.hasClass("visible")) {
					return;
				}
				// 画面外にでないようにする
				const cage = {
					top: 0,
					left: 0,
					right: window.innerWidth,
					bottom: window.innerHeight,
				};
				const tt = {
					top: event.clientY,
					left: event.clientX,
					right: event.clientX + this.$tooltip.innerWidth(),
					bottom: event.clientY + this.$tooltip.outerHeight(),
				};
				/** 画面外下にはみ出る長さ */
				const overBottom =
					cage.bottom < tt.bottom ? tt.bottom - cage.bottom : 0;
				this.$tooltip.css("top", event.clientY - overBottom);
				this.$tooltip.css("left", event.clientX);
				this.$tooltip.css("margin-left", "2rem");
			}
		}
	}
}
