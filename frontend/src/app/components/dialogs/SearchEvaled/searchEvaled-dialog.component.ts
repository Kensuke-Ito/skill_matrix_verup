
import {finalize, take} from 'rxjs/operators';
import { Component,ViewChild,Input, Output,EventEmitter } from "@angular/core";
import {MatTabsModule} from "@angular/material";
import { SelectDialogCore,CollaboGridComponent,DialogCore } from "@cfw/ui";
import { TranslateService } from "@ngx-translate/core";
import { ColDef, VerticalStack } from "ag-grid";
import {FormControl} from '@angular/forms'
import {SearchEvaledService} from "@app/services/SearchEvaled.service"
import { ErrorService } from "@app/services/error.service";
import {EvaledUserConditionDomain} from '@app/data/SearchEvaled/EvaledUserConditionDomain'
import { TabHeadingDirective } from "ngx-bootstrap/tabs";
import { BreakpointObserver } from "@angular/cdk/layout";
import { LoadingManageService } from "@app/services/loading-manage.service";
import { UserService } from "@app/services/user.service";
import * as moment from 'moment';
import { Mst } from "@app/data/mst";
import { MstChild } from "@app/data/check-target/mst-child"; //連動プルダウン用クラス

@Component({
	selector: "app-searchEvaled-dialog",
	templateUrl: "./searchEvaled-dialog.component.html",
	styleUrls: ["./searchEvaled-dialog.component.css"]
})
export class SearchEvaledDialog extends DialogCore{
	/** 部門コンボボックスデータ */
	@Input() departmentMst: Mst[] = [];
	/** 事業所コンボボックスデータ */
	@Input() _officeMst: MstChild[] = [];
	@Input() officeMst: Mst[] = [];
	/** 拠点部署コンボボックスデータ */
	@Input() _busyoMst: MstChild[] = [];
	@Input() busyoMst: Mst[] = [];
	/** 機種コンボボックスデータ */
	@Input() modelMst: Mst[] = [];
	@Input() _modelMst: MstChild[] = [];
	/** ステータスコンボボックスデータ */
	@Input() statusMst: Mst[] = [];

	@Output() returnData=new EventEmitter<any>();

	@ViewChild("ResultGrid") resultGrid: CollaboGridComponent;

	/**戻り値 */
	selectedUser: any = {
		userId:"",
		//社員or協力会社社員
		empType:"",
	};

	/** */
	resultColumnDefs: ColDef[] = [
		{
			headerName: this.translate.instant("dialogs.searchEvaled.resultgrid.busyoName"),
			width: 120,
			field: "busyoName"
		},
		{
			headerName: this.translate.instant("dialogs.searchEvaled.resultgrid.employeeCode"),
			width: 90,
			field: "employeeCode"
		},
		{
			headerName: this.translate.instant("dialogs.searchEvaled.resultgrid.employeeName"),
			width: 120,
			field: "employeeName"
		},
		{
			headerName: this.translate.instant("dialogs.searchEvaled.resultgrid.evaluatorName"),
			width: 120,
			field: "evaluatorName"
		},
		{
			headerName: this.translate.instant("dialogs.searchEvaled.resultgrid.updateDate"),
			width: 90,
			field: "updateDate"
		},
		{
			headerName: this.translate.instant("dialogs.searchEvaled.resultgrid.statusName"),
			width: 100,
			field: "statusName"
		},
		{
			headerName: this.translate.instant("dialogs.searchEvaled.resultgrid.modelName"),
			width: 100,
			field: "modelName"
		},
		{
			headerName: this.translate.instant("dialogs.searchEvaled.resultgrid.lcName"),
			width: 100,
			field: "lcName"
		},
		{
			headerName: this.translate.instant("dialogs.searchEvaled.resultgrid.className"),
			width: 100,
			field: "className"
		},
		{
			//社員種別
			headerName:"employeeKind",
			field:"employeeKind",
			hide:true
		}

	];
	isNotFound:boolean = false;	/**結果レコードの有無 */

	
	searchCondition :EvaledUserConditionDomain ={
		department: "",
		office: "",
		busyo: "",
		model: "",
		status: "",
		usrnm: "",
		usrid: "",
		evalUsrid: this.userService.userId,
	};
	constructor(
		private translate: TranslateService,
		private searchEvaledService:SearchEvaledService,
		private loadingService: LoadingManageService,
		private errorService: ErrorService,
		private userService: UserService,
	) {
		super();
	}

	ngOnInit(){
	}
	ngAfterViewInit() {
		super.ngAfterViewInit()

		this.loadingService.showLoading();
		this.searchEvaledService
			.getCondition().pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.departmentMst = x.departmentList;
					this._officeMst = x.officeList;
					this._busyoMst = x.busyoList;
					this._modelMst = x.modelList;
					this.statusMst = x.statusList;
					this.modelMst = this._modelMst.map(r =>{
						let x = new Mst();
						x.id = r.id;
						x.name = r.name
						return x;
					}).filter((item, index, self) =>
						self.findIndex(_item =>
							_item.id === item.id
						) === index
					);	

				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error);
				}
			);
	}

	/** 
	 * 部門または事業所条件の変更イベント
	 * どちらかが変更された際にその下位要素の絞り込みを行う
	 * （「部門」→「事業所」→「拠点部署」の順 ）
	 */
	changeLinkedCond(){
		this.loadingService.showLoading();
		let tmp_busyoMst = this._busyoMst;
		if(!!this.searchCondition.department) {
			this.officeMst = this._officeMst.filter(r  =>
									r.parent == this.searchCondition.department
								).map(r =>{
								let x = new Mst();
								x.id = r.id;
								x.name = r.name
								return x;
							}).filter((item, index, self) =>
								self.findIndex(_item =>
									_item.id === item.id
								) === index
							);
			const officeIDs: string[] = this.officeMst.map(r => r.id);
			//対象事業所がなければ無選択状態にリセット
			if(officeIDs.indexOf(this.searchCondition.office) == -1){
				this.searchCondition.office = "";
			}
			//孫要素の絞り込み
			tmp_busyoMst = tmp_busyoMst.filter(r  =>
				{
					return (officeIDs.indexOf(r.parent) >= 0);
				}
			);
		}else {
			this.officeMst = this._officeMst.map(r =>{
								let x = new Mst();
								x.id = r.id;
								x.name = r.name
								return x;
							}).filter((item, index, self) =>
								self.findIndex(_item =>
									_item.id === item.id
								) === index
							);
		}

		if(!!this.searchCondition.office) {
			tmp_busyoMst = tmp_busyoMst.filter(r  =>
									r.parent == this.searchCondition.office
							);
		}
		//対象拠点部署がなければ無選択状態にリセット
		if(tmp_busyoMst.map(r => r.id).indexOf(this.searchCondition.busyo) == -1){
			this.searchCondition.busyo = "";
		}
		this.busyoMst = tmp_busyoMst.map(r =>{
							let x = new Mst();
							x.id = r.id;
							x.name = r.name
							return x;
						}).filter((item, index, self) =>
							self.findIndex(_item =>
								_item.id === item.id
							) === index
						);
		this.loadingService.hideLoading();
	}

	/** グリッド内のデータ選択 */
	onSelectedRow(event:any){
		this.selectedUser.userId=event.employeeCode;
		this.selectedUser.empType=event.employeeKind;
	}

	/** 選択ボタン*/
	onSelect(){
		this.returnData.emit(this.selectedUser);

		//ダイアログ消す
		super.hide();
		super.ngOnDestroy();
	}

	/**クリアボタン */
	onClear(){
		this.searchCondition ={
			department: "",
			office: "",
			busyo: "",
			model: "",
			status: "",
			usrnm: "",
			usrid: "",
			evalUsrid: this.userService.userId,
		};
	}

	/**検索処理 */
	onSearch(){
		this.selectedUser= {
			userId:"",
			empType:"",
		};
		
		this.loadingService.showLoading();
		this.searchEvaledService
		.getEvaledUser(this.searchCondition)
		.subscribe(x => {
			this.resultGrid.setData(
				x.map(record =>{
					return {
						busyoName: record.busyoName,
						employeeCode: record.employeeCode,
						employeeName: record.employeeName,
						evaluatorName: record.evaluatorName,
						updateDate: moment(record.updateDate,"YYYYMMDDHHmmss").format("YYYY/MM/DD"),
						statusName: record.statusName,
						lcName: record.lcName,
						className: record.className,
						modelName: record.modelName,
						employeeKind: record.employeeKind,
					}
				})
			);
			this.isNotFound= !(x.length > 0);
			this.loadingService.hideLoading();
		});
	}

	/** 閉じるボタン*/
	onClose(){		
		super.hide();
		super.ngOnDestroy();
	}
}

