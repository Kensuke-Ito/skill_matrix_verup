import * as ExcelConst from '@app/components/exportExcelJS/excelClient/excelConst';
import { Globals } from '@app/globals';
import { Injectable } from '@angular/core';
@Injectable()
export class LvManageTemplate {
    constructor(
        public globals: Globals
    ){

    }
    lvTemplate = [
        {
            cellId : "A1",
            title : "exportExcel.lvManage.levelnumber",
            font : ExcelConst.fontMerioBold,
            fill: ExcelConst.sequencebackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId : "B1",
            title : "exportExcel.lvManage.model",
            font : ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
            
        },
        {
            cellId : "C1",
            title : "exportExcel.lvManage.work",
            font : ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId : "D1",
            title : "exportExcel.lvManage.level",
            font : ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId : "E1",
            title : "exportExcel.lvManage.numberofachivementofitems",
            font : ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,

        },
        {
            cellId : "F1",
            title : "exportExcel.lvManage.actionFlg",
            font : ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId : "G1",
            title :   (this.globals.versionMaster02)
            
        },
    ]
 } 