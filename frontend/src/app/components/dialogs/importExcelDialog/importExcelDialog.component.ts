
import {finalize, take} from 'rxjs/operators';

import { TranslateService } from '@ngx-translate/core';
import { Component, HostListener, ElementRef, ViewChild } from '@angular/core';
import { DialogCore } from "@cfw/ui";

import { ErrorService } from '@app/services/error.service';
import { MessageService, LoadingService, DialogService } from '@cfw/service';
import { Globals } from '@app/globals';
import { LoadingManageService } from '@app/services/loading-manage.service';
import { ImportService } from '@app/services/import.service';
import { ResultImportDialogComponent } from '../resultImportExcelDialog/resultImportExcelDialog.component';
import { ExcelClientService } from '@app/components/exportExcelJS/excelClient/excelClient';
declare var $: any;
@Component({
    selector: 'importExcel',
    templateUrl: './importExcelDialog.component.html',
    styleUrls: ["./importExcelDialog.component.css"],
    providers: [

    ]
})

export class ImportExcelDialogComponent extends DialogCore {
    fileName: string;
    fileNameZip: string;
    fileSize: string;
    fileExt: string;
    canUpload: boolean = false;
    fileUpload: File = null;
    isImportSuccess: boolean;
    htmlResult = "";
    versionCheck: number;
    @ViewChild("uploader") inputUpload: ElementRef;
    @ViewChild("UploadZip") inputUploadZip: ElementRef;
    constructor(
        private translate: TranslateService,
        private service: ImportService,
        private errorService: ErrorService,
        private messageService: MessageService,
        private globals: Globals,
        // private loadingService : LoadingService,
        private loadingService: LoadingManageService,
        private dialogService : DialogService,
        private excelClientService : ExcelClientService
    ) {
        super();
    }
    ngOnInit() {
    }

    open(): ImportExcelDialogComponent {
        return super.open() as ImportExcelDialogComponent;
    }

    protected _preventAndStop(event: any): any {
        event.preventDefault();
        event.stopPropagation();
    }

    @HostListener('drop', ['$event'])
    public onDropFile(event: any): void {
        this._preventAndStop(event);
        $("#dropArea").css("border", "1px dashed gray");
        var files = (<DragEvent>event).dataTransfer.files;
        if (files[0]) {
            this.fileUpload = files[0];
            this.fileName = files[0].name;
            this.fileExt = this.fileName.split('.')[1];
            this.inputUpload.nativeElement.value = "";
            if (['xlsx', 'xlsm', 'xls'].indexOf(this.fileExt) == -1) {
                this.messageService.open(
                    this.translate.instant("error.error"),
                    this.translate.instant("message.K006"),
                    0
                );
                return;
            }

        }
    }

    onSelectFile(e) {
        if (e.target.files[0]) {
            this.fileUpload = e.target.files[0];
            this.fileName = e.target.files[0].name;
            const split = this.fileName.split('.');
            this.fileExt = split[split.length - 1];
            this.inputUpload.nativeElement.value = "";
        }
    }

    onChoseFileZip(e) {
        if (e.target.files[0]) {
            this.fileUpload = e.target.files[0];
            this.fileNameZip = e.target.files[0].name;
            const split = this.fileNameZip.split('.');
            this.fileExt = split[split.length - 1];
            this.inputUploadZip.nativeElement.value = "";
        }
    }

    public changeColor() {
        event.preventDefault();
        $("#dropArea").css("border", "1px dashed red");
    }

    public changeDefault() {
        event.preventDefault();
        $("#dropArea").css("border", "1px dashed gray");
    }

    onUploadFile() {       
        if (['xlsx', 'xlsm', 'xls'].indexOf(this.fileExt) == -1 || this.fileName == null) {
            this.messageService.open(
                this.translate.instant("error.error"),
                this.translate.instant("message.E006"),
                0
            );
            return;
        }

        this.excelClientService.importSubject.next({parentId: this.globals.parentMasterId,file: this.fileUpload});
        this.hide();
        return;

        let data = new FormData();
        data.append("file", this.fileUpload);
        this.loadingService.showLoading();
        this.service
            .checkVersion(data,this.globals.parentMasterId).pipe(
            take(1),
            finalize(() => {          
                if(this.loadingService.hideLoading() != null){
                    this.loadingService.hideLoading()
                };
            }),)
            .subscribe(
                (x) => {
                   if(x != 0){
                    let data = new FormData();
                      data.append("file",this.fileUpload);
                      data.append("ext",this.fileExt);
                      
                      this.service.importExcel(data,this.globals.parentMasterId).pipe(
                    		take(1),
                    		finalize(() => {
                    			this.loadingService.hideLoading();
                    		}),)
                    		.subscribe(
                    			(x) => {                                    
                                        const importCompRef = this.dialogService.Instantiate(ResultImportDialogComponent);
                                        const importDialog = importCompRef.instance as ResultImportDialogComponent
                                        const exportComponent = importDialog.open(x.data);
                                        this.hide();                                 
                    			},
                    			(error) => {
                    				console.error(error);
                    				this.loadingService.hideLoading();
                    			}
                    		);
                   }else{
                    this.messageService.open(
                        this.translate.instant("error.error"),
                        this.translate.instant("message.K007"),
                        0
                    );
                   }
                },
                (error) => {
                    console.error(error);
                    this.errorService.showBackEndError(error, "update");
                }
            );
    }
    onCancel() {
        this.hide();
    }

}
