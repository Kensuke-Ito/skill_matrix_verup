import { Injectable, ErrorHandler, Injector } from '@angular/core';
import { MessageService } from '@cfw/service';
import { TranslateService } from '@ngx-translate/core';
import { ErrorService } from './error.service';
import { LoadingManageService } from './loading-manage.service';
import { environment } from "environments/environment";

@Injectable()
export class ErrorHandlerService implements ErrorHandler {

    /** エラー発生時にmessageServiceをDI。 */
    private messageService;
    /** エラー発生時にloadingServiceをDI。 */
    private loadingService;

    constructor(
        private injector: Injector,
        private translate: TranslateService,
        private errorService: ErrorService
    ) { }

    handleError(error: Error) {

        //MessageServiceがDIできていない場合、Injectorより手動で取得する。
        if (!this.messageService) {
            this.messageService = this.injector.get(MessageService);
        }
        if(!this.loadingService){
            this.loadingService = this.injector.get(LoadingManageService)
        }

        this.loadingService.hideLoading()

        this.messageService.open(this.translate.instant('error.error'), this.translate.instant('error.angularError'), 0, 4)
            .take(1).subscribe(x => {
                console.error(error)
            });

    }
} 
