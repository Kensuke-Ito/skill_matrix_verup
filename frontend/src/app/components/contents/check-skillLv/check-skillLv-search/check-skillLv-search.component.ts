
import {take} from 'rxjs/operators';
import { Component, OnInit, Input, ViewChild, Output, EventEmitter } from '@angular/core';
import { TranslateService } from "@ngx-translate/core";
import { MessageService } from "@cfw/service";
import { Mst } from "@app/data/mst";
import { CollaboGridComponent } from "@cfw/ui";

import { checkSkillLvSearchCondition } from "@app/data/check-skillLv/check-skillLv-search-condition";

@Component({
    selector: 'check-skillLv-search',
    templateUrl: './check-skillLv-search.component.html',
	styleUrls: ["./check-skillLv-search.component.css"]
})
export class checkSkillLvSearchComponent implements OnInit {
	/** 部門コンボボックスデータ */
	@Input() departmentMst: Mst[] = [];
	/** 事業所コンボボックスデータ */
	@Input() officeMst: Mst[] = [];
	/** 拠点部署コンボボックスデータ */
	@Input() busyoMst: Mst[] = [];
	/** 分類コンボボックスデータ */
	@Input() clsMst: Mst[] = [];
	/** 機種コンボボックスデータ */
	@Input() modelMst: Mst[] = [];
	@Input() lcMst: Mst[] = [];
	@Input() years: Mst[] = [];

	@Output() changeLinkedCond: EventEmitter<checkSkillLvSearchCondition> = new EventEmitter<checkSkillLvSearchCondition>();
	@Output() search: EventEmitter<checkSkillLvSearchCondition> = new EventEmitter<checkSkillLvSearchCondition>();

	@ViewChild("ResultGrid") resultGrid: CollaboGridComponent;
	maxYear;

	/** 検索条件Data */
	searchCondition: checkSkillLvSearchCondition = {
		department: "",
		office: "",
		busyo: "",
		usrid: "",
		usrnm: "",
		cls: "",
		model: "",
		level: "",
		lcCode: "",
		year: ""
	};

	constructor(
		private translateService: TranslateService,
		private messageService: MessageService,

	) {}

	ngOnChanges(){
		this.maxYear = Math.max(...(this.years.map(x=>+x.id)||[]))
		this.searchCondition.year = this.maxYear;
	}

	ngOnInit() {
		//this.searchCondition.year = this.maxYear.toString();
	}

	/** 部門プルダウンメニュー変更 */
	onChangeLinkedCond() {
		this.changeLinkedCond.emit(this.searchCondition);
	}

	/** 検索ボタン押下 */
	onSearch() {		
		if(!this.searchCondition.year  || this.searchCondition.year == "") {
			this.messageService
			.open(
				this.translateService.instant("error.error"),
				this.translateService.instant('message.K011'),
				0,
				4
			).pipe(
			take(1))
			.subscribe((x) => {
			});
			return;
		};
		this.search.emit(this.searchCondition);
	}

	/** クリアボタン押下 */
	onClear(){
		this.searchCondition = {
			department: "",
			office: "",
			busyo: "",
			usrid: "",
			usrnm: "",
			cls: "",
			model: "",
			level: "",
			lcCode: "",
			year: ""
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
