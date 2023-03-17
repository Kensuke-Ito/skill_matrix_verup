import * as ExcelConst from '@app/components/exportExcelJS/excelClient/excelConst';
import { Globals } from '@app/globals';
import { Injectable } from '@angular/core';
@Injectable()
export class EmpManageTemplate {
    constructor(
        public globals: Globals
    ){

    }
    empTemplate = [
			{
				cellId : "A1",
				title : "exportExcel.mstEmp.employeemanagementnumber",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.sequencebackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
			},
			{
				cellId : "B1",
				title : "exportExcel.mstEmp.department",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
                
            },
            {
				cellId : "C1",
				title : "exportExcel.mstEmp.busyo",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "D1",
				title : "exportExcel.mstEmp.busyo2",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
          
            {
				cellId : "E1",
				title : "exportExcel.mstEmp.employeenumber",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,

            },
            {
				cellId : "F1",
				title : "exportExcel.mstEmp.employeename",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.sequencebackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,

            },
            {
				cellId : "G1",
				title : "exportExcel.mstEmp.emailadress",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.sequencebackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,

            },
            {
				cellId : "H1",
				title : "exportExcel.mstEmp.actionFlg",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "I1",
                title : (this.globals.versionMaster04),
            },
        ]
    }