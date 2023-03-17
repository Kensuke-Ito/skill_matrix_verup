import { Component, OnInit, Input, ViewChild, Output, EventEmitter } from "@angular/core";
import { checkTargetGridData } from "@app/data/check-target/check-target-grid-data.model";
import { CollaboGridComponent } from "@cfw/ui";
import { TranslateService } from "@ngx-translate/core";
import * as moment from "moment";

@Component({
	selector: "check-target-grid",
	templateUrl: "./check-target-grid.component.html",
	styleUrls: ["./check-target-grid.component.css"]
})
export class checkTargetGridComponent implements OnInit {
	@ViewChild("ResultGrid") resultGrid: CollaboGridComponent;

	@Input() set notifyGrid(gd: checkTargetGridData[]) {
		this.gridData = gd;
		this.resultGrid.setData(gd);

		//グリッド内見切れ回避
		/*
		if (!!this.resultGrid.gridApi) {
			this.resultGrid.gridApi.sizeColumnsToFit();
		}
		*/
	}

	gridData: checkTargetGridData[] = [];

	
	columnDefs = [];

	constructor(private translateService: TranslateService) {}

	ngOnInit() {
		this.setColDef();
	}


	
	setColDef() {
		this.columnDefs = [
			{
				headerName: this.translateService.instant("checkTarget.gridheader.employeeNo"),
				field: "employeeNo",
				tooltipField: "employeeNo",
				width: 90
			},
			{
				headerName: this.translateService.instant("checkTarget.gridheader.employeeName"),
				field: "employeeName",
				tooltipField: "employeeName",
				width: 140
			},
			{
				headerName: this.translateService.instant("checkTarget.gridheader.evaluatorName"),
				field: "evaluatorName",
				tooltipField: "evaluatorName",
				width: 140
			},
			{
				headerName: this.translateService.instant("checkTarget.condition.LC"),
				field: "lcName",
				tooltipField: "lcName",
				width: 140
			},
			{
				headerName: this.translateService.instant("checkTarget.gridheader.className"),
				field: "className",
				tooltipField: "className",
				width: 140
			},
			{
				headerName: this.translateService.instant("checkTarget.gridheader.modelName"),
				field: "modelName",
				tooltipField: "modelName",
				width: 140
			},
			{
				headerName: this.translateService.instant("checkTarget.gridheader.workName"),
				field: "workName",
				tooltipField: "workName",
				width: 140
			},
			{
				headerName: this.translateService.instant("checkTarget.gridheader.partsName"),
				field: "partsName",
				tooltipField: "partsName",
				width: 140
			},
			{
				headerName: this.translateService.instant("checkTarget.gridheader.skillName"),
				field: "skillName",
				tooltipField: "skillName",
				width: 300
			},
			{
				headerName: this.translateService.instant("checkTarget.gridheader.skillDetail"),
				field: "skillDetail",
				tooltipField: "skillDetail",
				width: 300
			},
			{
				headerName: this.translateService.instant("checkTarget.gridheader.targetAchieved"),
				field: "targetAchieved",
				tooltipField: "targetAchieved",
				hide:true,
				width: 100
			},
			{
				headerName: this.translateService.instant("checkTarget.gridheader.targetAchieved"),
				field: "targetAchievedMsg",
				tooltipField: "targetAchievedMsg",
				width: 100
			},
			{
				headerName: this.translateService.instant("checkTarget.gridheader.departmentName"),
				field: "departmentName",
				tooltipField: "departmentName",
				width: 140
			},
			{
				headerName: this.translateService.instant("checkTarget.gridheader.officeName"),
				field: "officeName",
				tooltipField: "officeName",
				width: 140
			},
			{
				headerName: this.translateService.instant("checkTarget.gridheader.busyoNameA"),
				field: "busyoNameA",
				tooltipField: "busyoNameA",
				width: 140
			},
			{
				headerName: this.translateService.instant("checkTarget.gridheader.busyoNameB"),
				field: "busyoNameB",
				tooltipField: "busyoNameB",
				width: 140
			}

		];
	}
}
