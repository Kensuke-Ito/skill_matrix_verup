
import {finalize, take} from 'rxjs/operators';
import {
	Component,
	ElementRef,
	Input,
	ViewChild,
} from "@angular/core";
import { exportAndImportSetSkillSearchCondition } from "@app/data/exportAndImportSetSkill/exportAndImportSetSkillComponent-search-condition";
import { MstChild } from "@app/data/check-target/mst-child";
import { Mst } from "@app/data/mst";
import { ErrorService } from "@app/services/error.service";
import { LoadingManageService } from "@app/services/loading-manage.service";
import { checkSkillLvService } from "@app/services/check-skillLv.service";
import { exportAndImportSetSkillService } from "@app/services/exportAndImportSetSkill.service";
import { MessageService } from "@cfw/service";
import { TranslateService } from "@ngx-translate/core";
import { Globals } from "@app/globals";
import { MstEvalService } from "@app/services/manage/mst-eval.service";
import * as _ from "lodash"
import { exportAndImportSetSkillGridComponent } from "@app/components/contents/exportAndImportSetSkill/exportAndImportSetSkill-grid/exportAndImportSetSkill-grid.component";

@Component({
	selector: "exportAndImportSetSkill",
	templateUrl: "./exportAndImportSetSkill.component.html",
	styleUrls: ["./exportAndImportSetSkill.component.css"],
})
export class exportAndImportSetSkillComponent {
	@Input() departmentMst: Mst[] = [];
	/** 事業所コンボボックスデータ */
	@Input() _officeMst: MstChild[] = [];
	@Input() officeMst: Mst[] = [];
	/** 拠点部署コンボボックスデータ */
	@Input() _busyoMst: MstChild[] = [];
	@Input() busyoMst: Mst[] = [];
	@Input() lcMst: Mst[] = [];
	@ViewChild("grid") grid: exportAndImportSetSkillGridComponent;

	public evaluatorList = [];
	private element: HTMLElement;
	frameId: number;
	frameWidth: number[] = [25, 75];
	busyo;

	constructor(
		private elementRef: ElementRef,
		private loadingService: LoadingManageService,
		private errorService: ErrorService,
		private checkSkillLvService: checkSkillLvService,
		private exportAndImportSetSkillService: exportAndImportSetSkillService,
		private messageService: MessageService,
		private translateService: TranslateService,
		private MstEvalService: MstEvalService,
		public globals: Globals
	) {
	}

	ngOnInit() {
		this.frameId = 3;
		this.frameWidth;
		this.element = this.elementRef.nativeElement;
	}

	ngAfterViewInit() {
		this.loadingService.showLoading();
		this.checkSkillLvService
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
					this.lcMst = x.lcList;
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					this.errorService.showBackEndError(error);
				}
			);
	}

	changeLinkedCond(cond: exportAndImportSetSkillSearchCondition) {
		this.loadingService.showLoading();
		let tmp_busyoMst = this._busyoMst;
		if (!!cond.department) {
			this.officeMst = this._officeMst.filter(r =>
				r.parent == cond.department
			).map(r => {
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
			if (officeIDs.indexOf(cond.office) == -1) {
				cond.office = "";
			}
			//孫要素の絞り込み
			tmp_busyoMst = tmp_busyoMst.filter(r => {
				return (officeIDs.indexOf(r.parent) >= 0);
			}
			);
		} else {
			this.officeMst = this._officeMst.map(r => {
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

		if (!!cond.office) {
			tmp_busyoMst = tmp_busyoMst.filter(r =>
				r.parent == cond.office
			);
		}

		//対象拠点部署がなければ無選択状態にリセット
		if (tmp_busyoMst.map(r => r.id).indexOf(cond.busyo) == -1) {
			cond.busyo = "";
		}
		this.busyoMst = tmp_busyoMst.map(r => {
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

	getBusyoNm(busyo) {
		let obj;
		obj = this._busyoMst.filter((item) => {
			return item.id == busyo
		})
		this.busyo = obj[0].name
	}
	gridData;
	searchDataSetSkill(cond: exportAndImportSetSkillSearchCondition) {
		//this.canShowSearchGrid = true;
		this.getBusyoNm(cond.busyo);
		this.loadingService.showLoading();
		this.exportAndImportSetSkillService
			.exportAndImportSetSkillData(cond).pipe(
			take(1),
			finalize(() => {
				this.loadingService.hideLoading();
			}),)
			.subscribe(
				(x) => {
					this.gridData = x;
					if (this.gridData.emplInfos.length == 0 || this.gridData.mdls.length == 0) {
						this.messageService
							.open(
								this.translateService.instant(
									"error.error"
								),
								this.translateService.instant(
									"message.I007"
								),
								0,
								4
							)
						this.globals.viewResult = false;
					}
					else {
						this.globals.viewResult = true
					}
					this.getEvaluatorList(cond);
				},
				(error) => {
					console.error(error);
					this.loadingService.hideLoading();
					console.log(error.name)
					if (!!error.name && error.name == "TimeoutError") {
						this.messageService
							.open(
								this.translateService.instant("error.error"),
								this.translateService.instant("message.E005"),
								0,
								4
							).pipe(
							take(1))
							.subscribe(x => {
								console.error(error);
							});
					} else {
						this.errorService.showBackEndError(error);
					}
				}
			);
		this.grid.isDisabled = true;
		//this.globals.viewResult = true
	}

	// setDataForGrid(){
	// 	for(let i = 0; i < this.data.emplInfos.length; i++){
	// 		for(let j = 0; j < this.data.mdls.length; j++){

	// 		}
	// 	}
	// }

	private getEvaluatorList(condition: exportAndImportSetSkillSearchCondition) {
		this.MstEvalService.getEval(condition.busyo).toPromise().then(res=>{
				this.evaluatorList = res.evaluatorList != null ? res.evaluatorList : this.evaluatorList;
			}
		).catch(error=>{
			console.log(error);
			return;
		});
	}

}
