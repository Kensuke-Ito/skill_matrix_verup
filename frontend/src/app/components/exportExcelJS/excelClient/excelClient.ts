import { Injectable } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import * as Excel from "exceljs";
import * as ExcelConst from "./excelConst"
import { Subject } from "rxjs";

interface cellNum {
	rowIndex: number;
    cellIndex: number;
}

interface FomulaParam {
	formula: String,
    cellString : string,
    cell : cellNum
}

@Injectable()
export class ExcelClientService {
    exportSubject : Subject<any> = new Subject<any>();
    importSubject : Subject<any> = new Subject<any>();

    constructor(private translate : TranslateService){}

    createWorkBook(){
        return new Excel.Workbook();
    }

    createSheet(workbook,sheetName,
        param = {
        pageSetup:{fitToPage: true, fitToHeight: 5, fitToWidth: 20
        },
        views: [{showGridLines: false}]
      }
    ){
        return workbook.addWorksheet(sheetName,param);
    }
    
    createSheetgridLines(workbook,sheetName,
        param = {
        pageSetup:{fitToPage: true, fitToHeight: 5, fitToWidth: 13
        }
      }
    ){
        return workbook.addWorksheet(sheetName,param);
    }

    exportReqDrawDate(mainGrid,fileName,template = null) {
        let data = this.getDataGrid(mainGrid);
        let colDefs = this.getColdef(mainGrid);
        const workbook = new Excel.Workbook();
        const worksheet = workbook.addWorksheet("Sheet0");
        if(template){
            this.createTemplate(worksheet,template);
        }
        this.writeAgGridToSheet(mainGrid,worksheet);
        
        this.saveWorkbook(workbook,fileName)
    }

    mapColDefToExcelCol(colDefs){
        let mapColDefToCell = [];
        let colIndex = 1;
        for(let i = 0 ; i <  colDefs.length ; i++,colIndex++){
            if(colDefs[i].excelParams){
                let param = {
                    field : colDefs[i].field,
                    colIndex : colDefs[i].excelParams.colIndex || colIndex,
                    excelParams : colDefs[i].excelParams,
                    width : colDefs[i].excelParams.colWidth ||  colDefs[i].actualWidth || 13
                }
                
                if(colDefs[i].excelParams.cellParams&&colDefs[i].excelParams.cellParams.col){
                    for(let j = 0; j < colDefs[i].excelParams.cellParams.col; j++){
                        colIndex+=j;
                        let colParam = {
                            field : colDefs[i].field,
                            colIndex : colDefs[i].excelParams.colIndex || colIndex,
                            excelParams : colDefs[i].excelParams,
                            splitI : j,
                            splitC : colDefs[i].excelParams.cellParams.split,
                        }
                        if(colDefs[i].excelParams.cellParams.colWidth && colDefs[i].excelParams.cellParams.colWidth.length == colDefs[i].excelParams.cellParams.col){
                            colParam["width"] = colDefs[i].excelParams.cellParams.colWidth[j]
                        }else{
                            colParam["width"] = (colDefs[i].excelParams.colWidth ||  colDefs[i].actualWidth || 13 ) / colDefs[i].excelParams.cellParams.col
                        }
                        mapColDefToCell.push(
                            colParam
                        );
                    }
                    continue;
                }
                mapColDefToCell.push(
                    param
                );
                
            }
        }
        return mapColDefToCell;
    }

    createTemplate(worksheet, template){
        for(let i = 0 ; i < template.length ; i++){
            let item = template[i];
            let cell =  worksheet.getCell(item.cellId);
            if(item.merge) worksheet.mergeCells(item.merge);
            cell.value = this.translate.instant(item.title);
            this.setStyleCell(cell,item);
            // worksheet.getColumn(i+1).width = template[i]["width"+this.translate.getDefaultLang()]
        }
    }

    async saveWorkbook(workbook ,fileName){
		fileName = `${fileName}`
		let uint8Array = await workbook.xlsx.writeBuffer()
		const blob = new Blob([uint8Array], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
		const isIE = window.navigator.userAgent.indexOf('Trident') != -1;
		if(isIE) {
			(window.navigator as any).msSaveBlob(blob, fileName);
		}else{
			const url = window.URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = url;
			a.download = fileName;
			a.click();
		}
	}

    

    getDataGrid(mainGrid){
        let data = [];
        mainGrid.gridApi.forEachNodeAfterFilterAndSort((node)=>{
            data.push(node.data);
        });
        return data;
    }

    async writeAgGridToSheet(mainGrid,worksheet,dataHiden = false){
        let colDefs = this.getColdef(mainGrid,dataHiden);
        let colIndex = 1;
        for(let i = 0; i < colDefs.length ; i++ ,colIndex++){
            if(colDefs[i].excelParams != null){
                let excelParams = colDefs[i].excelParams;
                if(excelParams.header != null){
                    let headerParams = excelParams.header;
                    let startHeader = headerParams.startRow || 1;
                    if(headerParams.header != null && headerParams.headerName == null){
                        for(let h = 0 ; h < headerParams.header.length ; h++,startHeader++){
                            let cell = worksheet.getRow(startHeader).getCell(colIndex);
                            if(headerParams.header[h].merge){
                                if(cell.isMerged == false){
                                    worksheet.mergeCells(startHeader,colIndex,startHeader,(colIndex+headerParams.header[h].merge-1))
                                }
                            }
                            if(headerParams.header[h].mergeColNum){
                                let colChar = cell.master._address.match(/[A-Z]+/g)[0] || null;
                                if(cell.isMerged == false){
                                    worksheet.mergeCells(colChar + startHeader + ':' + colChar + (headerParams.header[h].mergeColNum + startHeader -1))
                                }
                            }
                            cell.value = headerParams.header[h].name;
                            this.setStyleCell(cell,headerParams,headerParams.header[h]);
                        }
                    } else {
                        let cell = worksheet.getRow(headerParams.startRow).getCell(colIndex);
                        cell.value = headerParams.headerName;
                        if(headerParams.merge){
                            if(cell.isMerged == false){
                                worksheet.mergeCells(headerParams.merge);
                                let d = headerParams.merge.match(/\d+/g);
                                let m = headerParams.merge.match(/[A-Z]+/g);
                                if(m[0] != m[1]){
                                    colIndex+=(d[1]-d[0]-1)
                                }
                            }
                        }
                        this.setStyleCell(cell,headerParams);
                    }
                }
                
            }
        }
        
        await this.writeDataTocell(this.getDataGrid(mainGrid),this.mapColDefToExcelCol(colDefs),worksheet);
    }

    getColdef(mainGrid,dataHiden = false){
        let allColumn = mainGrid.gridColumnApi[dataHiden ? 'getAllColumns' : 'getAllDisplayedColumns']();
        let colDefs = [];
        for(let i = 0 ; i <  allColumn.length ; i++){
            if(allColumn[i].colDef.excelParams){
                let actualWith = allColumn[i].actualWidth * 0.17;
                let colDef = allColumn[i].colDef;
                colDef.actualWidth = actualWith;
                if(allColumn[i].colDef.excelParams.alwaysIsHide || !allColumn[i].colDef.hide ){
                    colDefs.push(colDef);
                }
            }
        }
        return colDefs;
    }

    setFormula(f : FomulaParam[] | FomulaParam | any,worksheet){
        if(f != null ){
            if(Array.isArray(f) && f.length > 0){
                for(let i = 0; i < f.length ; i++){
                    if(f[i].cellString != null && f[i].cellString != ""){
                        worksheet.getCell(f[i].cellString).value = { formula: f[i].formula};
                        continue;
                    }
                    if(f[i].cell != null){
                        worksheet.getRow(f[i].cell.rowIndex).getCell(f[i].cell.cellIndex).value = { formula: f[i].formula};
                        continue;
                    }
                }
            }else{
                if(f.cellString != null && f.cellString != ""){
                    worksheet.getCell(f.cellString).value = { formula: f.formula};
                    return;
                }
                if(f.cell != null){
                    worksheet.getRow(f.cell.rowIndex).getCell(f.cell.cellIndex).value = { formula: f.formula};
                    return;
                }
            }
            
        }
    }

    async writeDataTocell(data,mapColDefToCell,worksheet){
        let colIndex = 1;
        let setWidth = false;
        for(let i = 0 ; i < data.length ; i++){
            if(i == 1) setWidth = true; 
            for(let j = 0; j < mapColDefToCell.length ;j++,colIndex++){
                let excelParams = mapColDefToCell[j].excelParams;
                if(!setWidth){
                    if(excelParams.hidden){
                        worksheet.getColumn(mapColDefToCell[j].colIndex).hidden = true;
                    }else{
                        worksheet.getColumn(mapColDefToCell[j].colIndex).width = mapColDefToCell[j].width;
                    }
                }
                let curIndex = (excelParams.startRow || 1) +i;
                let cell = worksheet.getRow(curIndex).getCell(mapColDefToCell[j].colIndex);
                
                let value = ( data[i][mapColDefToCell[j].field] == null ? "" : data[i][mapColDefToCell[j].field] )+ "";
                if(mapColDefToCell[j].splitC){
                    value = value.split(mapColDefToCell[j].splitC)[mapColDefToCell[j].splitI] || "";
                }
                if(excelParams.cellParams && excelParams.cellParams.replaceData){
                    value = value.replace(excelParams.cellParams.replaceData.replaceReg, excelParams.cellParams.replaceData.replaceValue);
                }
                if(excelParams.cellParams.colSpan){
                    let colSpan = excelParams.cellParams.colSpan.split(":");
                    switch(colSpan[0]){
                        case 'dup':
                            let preIndex = excelParams.startRow+i-1;
                            if(preIndex > 0 && i > 0){
                                let cellPrev = worksheet.getRow(preIndex).getCell(mapColDefToCell[j].colIndex);
                                let valueCompareCurrent = value;
                                let valueComparePrev = cellPrev.value;
                                if(colSpan[1] && colSpan[1] != mapColDefToCell[j].field){
                                    valueCompareCurrent = (data[i][colSpan[1]] || "" )+ "";
                                    valueComparePrev = (data[i-1][colSpan[1]] || "" )+ "";
                                }
                                if(valueCompareCurrent == valueComparePrev){
                                    if(cellPrev.isMerged == true){
                                        let topMerge =  preIndex - cellPrev.master._mergeCount;
                                        let ColChar = cellPrev.master._address.match(/[A-Z]+/g)[0] || null;
                                        if(ColChar){
                                            worksheet.unMergeCells(ColChar+topMerge)
                                            worksheet.mergeCells(topMerge, mapColDefToCell[j].colIndex, curIndex, mapColDefToCell[j].colIndex);
                                        }
                                    }else{
                                        worksheet.mergeCells(preIndex, mapColDefToCell[j].colIndex, curIndex, mapColDefToCell[j].colIndex);
                                    }
                                }
                            }
                    }
                }
                if(excelParams.cellParams && excelParams.cellParams.numFmt) {
                    cell.value = (value != "") ? +value : value;
                    
                }else{
                    cell.value = value;
                }
                if(excelParams.cellParams && excelParams.cellParams.valueDefault){
                    cell.value =  excelParams.cellParams.valueDefault
                }
                worksheet.getRow(curIndex).height = excelParams.cellParams.rowHeight || 16;
                this.setStyleCell(cell,excelParams.cellParams || {});

            }
        }
    }

    setStyleCell(cell,style,style2 : any = {}){
        cell.fill = style2.fill || style.fill || null;
        cell.font = style2.font || style.font || null;
        cell.alignment = style2.alignment || style.alignment || null;
        cell.border = style2.border || style.border || null;
        cell.numFmt = style2.numFmt || style.numFmt || null;
    }

}