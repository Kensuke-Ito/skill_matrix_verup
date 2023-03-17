import { Component, OnInit, Input, ViewChild, Output, EventEmitter } from "@angular/core";
import { checkSkillLvGridData } from "@app/data/check-skillLv/check-skillLv-grid-data.model";
import { CollaboGridComponent } from "@cfw/ui";
import { TranslateService } from "@ngx-translate/core";
import * as moment from "moment";

@Component({
	selector: "check-skillLv-grid",
	templateUrl: "./check-skillLv-grid.component.html",
	styleUrls: ["./check-skillLv-grid.component.css"]
})
export class checkSkillLvGridComponent implements OnInit {
	@ViewChild("ResultGrid") resultGrid: CollaboGridComponent;

	@Input() set notifyGrid(gd: checkSkillLvGridData[]) {
		this.gridData = gd;
		this.resultGrid.setData(gd);
		
		//グリッド内見切れ回避
		if (!!this.resultGrid.gridApi) {
			this.resultGrid.gridApi.sizeColumnsToFit();
		}
	}

	gridData: checkSkillLvGridData[] = [];

	
	columnDefs = [];

	constructor(private translateService: TranslateService) {}

	ngOnInit() {
		this.setColDef();
	}


	
	setColDef() {
		this.columnDefs = [
			{
				headerName: this.translateService.instant("checkSkillLv.gridheader.employeeNo"),
				field: "employeeNo",
				tooltipField: "employeeNo",
				cellStyle: { 'text-align': 'right' },
				minWidth:90,
				width: 90
			},
			{
				headerName: this.translateService.instant("checkSkillLv.gridheader.employeeName"),
				field: "employeeName",
				tooltipField: "employeeName",
				cellStyle: { 'text-align': 'left' },
				width: 210
			},
			{
				headerName: this.translateService.instant("checkSkillLv.gridheader.LC"),
				field: "lcName",
				tooltipField: "lcName",
				cellStyle: { 'text-align': 'left' },
				width: 210,
				editable: true,

			},
			{
				headerName: this.translateService.instant("checkSkillLv.gridheader.className"),
				field: "className",
				tooltipField: "className",
				cellStyle: { 'text-align': 'left' },
				width: 210
			},
			{
				headerName: this.translateService.instant("checkSkillLv.gridheader.modelName"),
				field: "modelName",
				tooltipField: "modelName",
				cellStyle: { 'text-align': 'left' },
				width: 210
			},
			{
				headerName: this.translateService.instant("checkSkillLv.gridheader.level"),
				field: "level",
				tooltipField: "level",
				cellStyle: { 'text-align': 'left' },
				minWidth:80,
				width: 80
			},{
				headerName: this.translateService.instant("label.fiscalYear"),
				field: "year",
				tooltipField: "year",
				cellStyle: { 'text-align': 'left' },
				minWidth:80,
				width: 80
			},
			{
				headerName: this.translateService.instant("checkSkillLv.gridheader.departmentName"),
				field: "departmentName",
				tooltipField: "departmentName",
				cellStyle: { 'text-align': 'left' },
				width: 210
			},
			{
				headerName: this.translateService.instant("checkSkillLv.gridheader.officeName"),
				field: "officeName",
				tooltipField: "officeName",
				cellStyle: { 'text-align': 'left' },
				width: 210
			},
			{
				headerName: this.translateService.instant("checkSkillLv.gridheader.busyoNameA"),
				field: "busyoNameA",
				tooltipField: "busyoNameA",
				cellStyle: { 'text-align': 'left' },
				width: 210
			},
			{
				headerName: this.translateService.instant("checkSkillLv.gridheader.busyoNameB"),
				field: "busyoNameB",
				tooltipField: "busyoNameB",
				cellStyle: { 'text-align': 'left' },
				width: 210
			}

		];
	}
}
