import * as ExcelConst from '@app/components/exportExcelJS/excelClient/excelConst';
import { Globals } from '@app/globals';
import { Injectable } from '@angular/core';
@Injectable()
export class ColumnManageTemplate {
    constructor(
        public globals: Globals
    ) {

    }
    columnTemplate = [
        {
            cellId: "A1",
            title: "exportExcel.mstColumn.columnmaster",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.sequencebackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId: "B1",
            title: "exportExcel.mstColumn.mastercode",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.sequencebackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,

        },
        {
            cellId: "C1",
            title: "exportExcel.mstColumn.itemname",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId: "D1",
            title: "exportExcel.mstColumn.odr",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId: "E1",
            title: "exportExcel.mstColumn.nameJA",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,

        },
        {
            cellId: "F1",
            title: "exportExcel.mstColumn.nameEN",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,

        },
        {
            cellId: "G1",
            title: "exportExcel.mstColumn.nameZH",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,

        },
        {
            cellId: "H1",
            title: "exportExcel.mstColumn.nameZW",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,

        },
        {
            cellId: "I1",
            title: "exportExcel.mstColumn.actionFlg",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId: "J1",
            title: (this.globals.versionMaster07),
        },
    ]

    columnTemplate2 = [
        {
            cellId: "A1",
            title: "exportExcel.mstColumn.columnmaster",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.sequencebackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId: "B1",
            title: "exportExcel.mstColumn.mastercode",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.sequencebackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,

        },
        {
            cellId: "C1",
            title: "exportExcel.mstColumn.itemname",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId: "E1",
            title: "checkTarget.condition.LC",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId: "D1",
            title: "exportExcel.mstColumn.odr",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId: "F1",
            title: "exportExcel.mstColumn.nameJA",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,

        },
        {
            cellId: "G1",
            title: "exportExcel.mstColumn.nameEN",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,

        },
        {
            cellId: "H1",
            title: "exportExcel.mstColumn.nameZH",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,

        },
        {
            cellId: "I1",
            title: "exportExcel.mstColumn.nameZW",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,

        },
        {
            cellId: "J1",
            title: "exportExcel.mstColumn.actionFlg",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId: "K1",
            title: (this.globals.versionMaster07),
        },
    ]

    columnTemplate3 = [
        {
            cellId: "A1",
            title: "exportExcel.mstColumn.columnmaster",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.sequencebackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId: "B1",
            title: "exportExcel.mstColumn.mastercode",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.sequencebackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,

        },
        {
            cellId: "C1",
            title: "exportExcel.mstColumn.CSBusinessNo",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.sequencebackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId: "D1",
            title: "exportExcel.mstColumn.itemname",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId: "E1",
            title: "exportExcel.mstColumn.odr",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId: "F1",
            title: "exportExcel.mstColumn.nameJA",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId: "G1",
            title: "exportExcel.mstColumn.nameEN",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId: "H1",
            title: "exportExcel.mstColumn.nameZH",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId: "I1",
            title: "exportExcel.mstColumn.nameZW",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId: "J1",
            title: "exportExcel.mstColumn.actionFlg",
            font: ExcelConst.fontMerioBold,
            fill: ExcelConst.greenbackground,
            border: ExcelConst.borderThinBlack,
            alignment: ExcelConst.alignMiddleLeft,
        },
        {
            cellId: "K1",
            title: (this.globals.versionMaster07),
        },
    ]
}