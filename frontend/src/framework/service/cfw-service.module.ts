/******************
Author: Satoshi Ito
******************/

/*Module*/
import { NgModule } from '@angular/core';

/*service*/
import { EventService } from '@cfw/event/event.service';
import { MessageService } from '@cfw-service/messageService';
import { DialogService } from '@cfw-service/dialogService';
import { LoadingService } from '@cfw-service/loadingService';
import { StorageService } from '@cfw-service/storageService';
import { LocalStorageService } from '@cfw-service/localStorageService';
import { DBStorageService } from '@cfw-service/DBStorageService';
import { HttpService } from '@cfw/service/HttpService';

@NgModule({
	providers: [
		EventService,
		MessageService,
		DialogService,
		LoadingService,
		StorageService,
		LocalStorageService,
		DBStorageService,
		HttpService
	]
})
export class CollaboServiceModule { }
