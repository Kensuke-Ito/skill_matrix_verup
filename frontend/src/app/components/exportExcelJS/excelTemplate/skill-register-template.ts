import * as ExcelConst from '@app/components/exportExcelJS/excelClient/excelConst';
import { Globals } from '@app/globals';
import { Injectable } from '@angular/core';
@Injectable()
export class SkillRegisterTemplate {
    constructor(
        public globals: Globals
    ){

    }
    SkillParentTemplate = [
			{
				cellId : "A1",
				title : "exportExcel.skillRegister.skillcode",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.sequencebackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
			},
			{
				cellId : "B1",
				title : "exportExcel.skillRegister.lcName",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "C1",
				title : "exportExcel.skillRegister.className",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "D1",
				title : "exportExcel.skillRegister.modelName",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "E1",
				title : "exportExcel.skillRegister.workName",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "F1",
				title : "exportExcel.skillRegister.partsName",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "G1",
				title : "exportExcel.skillRegister.odr",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "H1",
				title : "exportExcel.skillRegister.dayEnable",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "I1",
				title : "exportExcel.skillRegister.skillRequired",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "J1",
				title : "exportExcel.skillRegister.nameJA",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "K1",
				title : "exportExcel.skillRegister.detail_JA",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "L1",
				title : "exportExcel.skillRegister.nameEN",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "M1",
				title : "exportExcel.skillRegister.detail_EN",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "N1",
				title : "exportExcel.skillRegister.nameZH",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "O1",
				title : "exportExcel.skillRegister.detail_ZH",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "P1",
				title : "exportExcel.skillRegister.nameZW",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },
            {
				cellId : "Q1",
				title : "exportExcel.skillRegister.detail_ZW",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,
            },     
            {
				cellId : "R1",
				title : "exportExcel.skillRegister.actionFlg",
                font : ExcelConst.fontMerioBold,
                fill: ExcelConst.greenbackground,
                border: ExcelConst.borderThinBlack,
                alignment: ExcelConst.alignMiddleLeft,

            },         

            // {
			// 	cellId : "S1",
			// 	title : "exportExcel.skillRegister.manual",
            //     font : ExcelConst.fontMerioBold,
            //     fill: ExcelConst.greenbackground,
            //     border: ExcelConst.borderThinBlack,
            //     alignment: ExcelConst.alignMiddleLeft,
            //     merge: "S1:W1"
            // }, 
            // {
			// 	cellId : "X1",
			// 	title : "exportExcel.skillRegister.flag",
            //     font : ExcelConst.fontMerioBold,
            //     fill: ExcelConst.greenbackground,
            //     border: ExcelConst.borderThinBlack,
            //     alignment: ExcelConst.alignMiddleLeft,
            //     merge: "X1:Z1"
            // }, 
            {
				cellId : "S1",
                title : (this.globals.versionMaster01),
            },
        ]

    ManualTemplate = [
    {
        cellId : "S2",
        title : "exportExcel.skillRegister.manualNumber",
        font : ExcelConst.fontMerioBold,
        fill: ExcelConst.sequencebackground,
        border: ExcelConst.borderThinBlack,
        alignment: ExcelConst.alignMiddleCenter,
        
    }, 
    {
        cellId : "T2",
        title : "exportExcel.skillRegister.manualName",
        font : ExcelConst.fontMerioBold,
        fill: ExcelConst.greenbackground,
        border: ExcelConst.borderThinBlack,
        alignment: ExcelConst.alignMiddleCenter
    }, 

    {
        cellId : "U2",
        title : "exportExcel.skillRegister.url",
        font : ExcelConst.fontMerioBold,
        fill: ExcelConst.greenbackground,
        border: ExcelConst.borderThinBlack,
        alignment: ExcelConst.alignMiddleCenter
    }, 
    
    {
        cellId : "V2",
        title : "exportExcel.skillRegister.lang",
        font : ExcelConst.fontMerioBold,
        fill: ExcelConst.greenbackground,
        border: ExcelConst.borderThinBlack,
        alignment: ExcelConst.alignMiddleCenter
    }, 

    {
        cellId : "W2",
        title : "exportExcel.skillRegister.actionFlg",
        font : ExcelConst.fontMerioBold,
        fill: ExcelConst.greenbackground,
        border: ExcelConst.borderThinBlack,
        alignment: ExcelConst.alignMiddleCenter,
    },
 ]

 
    FlagTemplate = [
    {
        cellId : "X2",
        title : "exportExcel.skillRegister.id",
        font : ExcelConst.fontMerioBold,
        fill: ExcelConst.sequencebackground,
        border: ExcelConst.borderThinBlack,
        alignment: ExcelConst.alignMiddleCenter
    }, 
    {
        cellId : "Y2",
        title : "exportExcel.skillRegister.busyo",
        font : ExcelConst.fontMerioBold,
        fill: ExcelConst.greenbackground,
        border: ExcelConst.borderThinBlack,
        alignment: ExcelConst.alignMiddleCenter
    }, 
    {
        cellId : "Z2",
        title : "exportExcel.skillRegister.actionFlg",
        font : ExcelConst.fontMerioBold,
        fill: ExcelConst.greenbackground,
        border: ExcelConst.borderThinBlack,
        alignment: ExcelConst.alignMiddleCenter,
    },     
 ]
}