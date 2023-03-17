import * as ExcelConst from '@app/components/exportExcelJS/excelClient/excelConst';
import { Globals } from '@app/globals';
import { Injectable } from '@angular/core';
@Injectable()
export class LocManageTemplate {
    constructor(
        public globals: Globals
    ){

    }
    locTemplate = [
			{
				cellId : "A1",
				title : "exportExcel.mstLocation.busyoNo",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.sequencebackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
			},
			{
				cellId : "B1",
				title : "exportExcel.mstLocation.odr",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
                
            },
            {
				cellId : "C1",
				title : "exportExcel.mstLocation.department",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "D1",
				title : "exportExcel.mstLocation.office",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "E1",
				title : "exportExcel.mstLocation.nameJA",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
			},
			{
				cellId : "F1",
				title : "exportExcel.mstLocation.nameEN",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
                
            },
            {
				cellId : "G1",
				title : "exportExcel.mstLocation.nameZH",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "H1",
				title : "exportExcel.mstLocation.nameZW",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },

            {
				cellId : "I1",
				title : "exportExcel.mstLocation.actionFlg",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,

            },
            {
				cellId : "J1",
                title : this.globals.versionMaster06,
            },
        ]
    }