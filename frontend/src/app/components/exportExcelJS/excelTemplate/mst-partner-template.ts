import * as ExcelConst from '@app/components/exportExcelJS/excelClient/excelConst';
import { Globals } from '@app/globals';
import { Injectable } from '@angular/core';
@Injectable()
export class PartnerManageTemplate {
    constructor(
        public globals: Globals
    ){

    }
    partnerTemplate = [
			{
				cellId : "A1",
				title : "exportExcel.mstPartner.busyo",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
			},
			{
				cellId : "B1",
				title : "exportExcel.mstPartner.busyo2",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
                
            },
            {
				cellId : "C1",
				title : "exportExcel.mstPartner.employeenumber",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.sequencebackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "D1",
				title : "exportExcel.mstPartner.employeename",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
          
            {
				cellId : "E1",
				title : "exportExcel.mstPartner.actionFlg",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,

            },         
            {
				cellId : "F1",
                title : (this.globals.versionMaster05),
            },
        ]
    }