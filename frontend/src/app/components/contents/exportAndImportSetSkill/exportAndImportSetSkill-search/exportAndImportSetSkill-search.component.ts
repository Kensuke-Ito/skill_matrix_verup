import { Component, OnInit, Input, ViewChild, Output, EventEmitter } from '@angular/core';
import { TranslateService } from "@ngx-translate/core";
import { DialogService } from "@cfw/service";
import { LoadingManageService } from "@app/services/loading-manage.service";
import { ErrorService } from "@app/services/error.service";

import { Mst } from "@app/data/mst";
import { CollaboGridComponent } from "@cfw/ui";
import { exportAndImportSetSkillSearchCondition } from '@app/data/exportAndImportSetSkill/exportAndImportSetSkillComponent-search-condition';
import { Globals } from '@app/globals';

@Component({
    selector: 'exportAndImportSetSkill-search',
    templateUrl: './exportAndImportSetSkill-search.component.html',
	styleUrls: ["./exportAndImportSetSkill-search.component.css"]
})
export class exportAndImportSetSkillSearchComponent implements OnInit {
	/** 部門コンボボックスデータ */
	@Input() departmentMst: Mst[] = [];
	/** 事業所コンボボックスデータ */
	@Input() officeMst: Mst[] = [];
	/** 拠点部署コンボボックスデータ */
	@Input() busyoMst: Mst[] = [];

	@Input() lcMst: Mst[] = [];
	


	@Output() changeLinkedCond: EventEmitter<exportAndImportSetSkillSearchCondition> = new EventEmitter<exportAndImportSetSkillSearchCondition>();
	@Output() search: EventEmitter<exportAndImportSetSkillSearchCondition> = new EventEmitter<exportAndImportSetSkillSearchCondition>();

	@ViewChild("ResultGrid") resultGrid: CollaboGridComponent;


	/** 検索条件Data */
	searchCondition: exportAndImportSetSkillSearchCondition = {
		department: "",
		office: "",
		busyo: "",
		lcCode: ""
	};


	constructor(
		private translateService: TranslateService,
		private dialogService: DialogService,
		private loadingService: LoadingManageService,
		private errorService: ErrorService,
		public globals: Globals

	) {}


	ngOnInit() {
	}

	/** 部門プルダウンメニュー変更 */
	onChangeLinkedCond() {
		if((this.searchCondition.department != null && this.searchCondition.department != '')
		 && (this.searchCondition.office != null && this.searchCondition.office !='')
		 && (this.searchCondition.busyo != null && this.searchCondition.busyo !='')){
			this.globals.isDisabledSearch = false;
		 }
		 else{
			this.globals.isDisabledSearch = true;
		 }
		this.changeLinkedCond.emit(this.searchCondition);
	}

	/** 検索ボタン押下 */
	onSearch() {
		this.search.emit(this.searchCondition);
	}

	/** クリアボタン押下 */
	onClear(){
		//this.resultGrid.setData([]);
		this.globals.viewResult = false;
		this.searchCondition = {
			department: "",
			office: "",
			busyo: "",
			lcCode: "",
		};
	}

	/* 整数のみの制約	*/
	isInteger(param : string){	
		let num : number = Number(param);
		return (
			Number.isInteger(num)
		);
	}

	/* 自然数のみの制約	*/
	isNaturalNumber(param : string){	
		let num : number = Number(param);
		return (
			Number.isInteger(num) &&
			num >= 0
		);
	}

}
