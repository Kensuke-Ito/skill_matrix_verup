
import {take} from 'rxjs/operators';

import { TranslateService } from '@ngx-translate/core';
import { Component, Output, ViewChild ,EventEmitter} from '@angular/core';
import { CollaboGridComponent, DialogCore } from "@cfw/ui";

import { LoadingService, MessageService } from '@cfw/service';
import { LcDialogService } from '@app/services/lcDialog.service';
declare var $: any;
@Component({
    selector: 'lcDialog',
    templateUrl: './lcDialog.component.html',
    styleUrls: ["./lcDialog.component.css"],
    providers: [

    ]
})

export class LcDialogComponent extends DialogCore {
    @ViewChild("lcGrid") lcGrid: CollaboGridComponent;
    @Output() returnData=new EventEmitter<any>();
    search = "";
    columnDefs = [];
    lang;
    constructor(
        private translate: TranslateService,
        private messageService: MessageService,
        private loadingService:LoadingService,
        private service : LcDialogService

    ) {
        super();
    }
    ngOnInit() {
    }

    setColDef(){
        this.columnDefs = [
            {   width: 40,
                resizeable:false,
                pinned:'left',
                headerCheckboxSelection : true,
                checkboxSelection:true
			},
            {
				headerName: this.translate.instant(
					"dialogs.lc.label"
				),
				field: "lcNm"+this.lang,
				width: 300,
				suppressMovable: true,
			},
        ]
    }

    open(lsList ? : any, lang?): LcDialogComponent {
        this.lang = lang || this.translate.getDefaultLang();
        this.onSearch(lsList);
        this.setColDef();
        return super.open() as LcDialogComponent;
    }

    async onSearch(lsList = []){
        let loading = this.loadingService.show();
        let res = await this.service.getLCs(this.search);
        loading.destroy();
        if(res.errorCode == null){
            this.lcGrid.setData(res.dataList);
            if(lsList != null && lsList.length > 0){
                setTimeout(_=>{
                    this.lcGrid.gridApi.forEachNodeAfterFilterAndSort(node=>{
                        if(lsList.find(x=>{return x.lcCd == node.data.lcCd})!= null){
                            node.setSelected(true);
                        }
                    })
                },200)
            }
        }else{
            this.showErrorMessage(this.getErrorMess(res.errorCode));
        }
    }

    close(){
        this.hide();
    }

    select(){
        let node = this.lcGrid.gridApi.getSelectedRows();
        this.returnData.emit(node);
        this.hide();
    }

    getErrorMess(errorCode){
		switch (errorCode){
			case "E98":
				return "error.databaseError"
			case "E99":
				return "error.systemError"
		}
	}

    showErrorMessage(mess, callBack = null){
		this.messageService
		.open(
			this.translate.instant("error.error"),
			this.translate.instant(mess),
			0,
			4
		).pipe(
		take(1))
		.subscribe((x) => {
			if (callBack) {
				callBack();
			}
		});
	}
}
