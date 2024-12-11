import { TranslateService } from '@ngx-translate/core';
import { Component } from '@angular/core';
import { DialogCore } from '@cfw/ui';
import { Globals } from '@app/globals';
declare var $: any;

@Component({
    selector: 'resultImportExcel',
    templateUrl: './resultImportExcelDialog.component.html',
    styleUrls: ["./resultImportExcelDialog.component.css"],
    providers: []
})

export class ResultImportDialogComponent extends DialogCore {
    error = false;
    reload = false;
    dataList = [];
    errorCount = 0;
    successCount = 0;
    data;
    counter = 0;
    rowChangeLog = [];
    constructor(
        private translate: TranslateService,
        private globals: Globals
    ) {
        super();
    }

    ngOnInit() { }

    open(data?): ResultImportDialogComponent {
        this.data = data;
        //this.dataList = data.dataList;
        this.rowChangeLog = data.rowChangeLog;
        //if(this.data && this.data.length > 0){
            this.successCount = data.success;
       // }
      //  if(data.importResult && data.importResult.errorList && data.importResult.errorList.length > 0){
            this.errorCount = data.error;
       // }
        this.reload = this.successCount > 0;
        this.error = this.errorCount > 0;
        return super.open() as ResultImportDialogComponent;
    }
    closeDialog() {
        // this.globals.subjectReload.next(this.reload);
        this.hide();
    }

    ngOnDestroy(): void {
        if(this.data.success > 0){
            this.globals.subjectReload.next({data : this.dataList , logChange : this.rowChangeLog});
        }
    }

    getMessageError(rowError){
        return this.translate.instant('manage.exceluse.label.errorLine') 
            + parseInt(rowError.rowError) + " ~ "
            + this.translate.instant('manage.exceluse.label.errorContents')
            + this.translate.instant('manage.exceluse.message.'+ (rowError.messageError)).replace("{0}", rowError.columnName).replace("{1}", rowError["extraText"])
        ;
    }
}
