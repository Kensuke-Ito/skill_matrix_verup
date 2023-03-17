import * as ExcelConst from '@app/components/exportExcelJS/excelClient/excelConst';
import { Globals } from '@app/globals';
import { Injectable } from '@angular/core';
@Injectable()
export class EvalManageTemplate {
    constructor(
        public globals: Globals
    ){

    }
    evalTemplate  = [
			{
				cellId : "A1",
				title : "exportExcel.mstEval.evaluatormanagementnumber",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.sequencebackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
                widthen:25
            },
            {
				cellId : "B1",
				title : "exportExcel.mstEval.evaluatoremployeenumber",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
                widthen:15
			},
			{
				cellId : "C1",
				title : "exportExcel.mstEval.employeename",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.sequencebackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
                widthen:15
                
            },
            {
				cellId : "D1",
				title : "exportExcel.mstEval.busyo",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
                widthen:15
            },
            {
				cellId : "E1",
				title : "exportExcel.mstEval.odr",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
                widthen:15
            },
            {
				cellId : "F1",
				title : "exportExcel.mstEval.actionFlg",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
                widthen:15

            },
            {
				cellId : "G1",
                title : (this.globals.versionMaster03),
            },
        ]
    }