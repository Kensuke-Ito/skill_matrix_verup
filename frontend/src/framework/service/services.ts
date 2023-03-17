/******************
Author: Satoshi Ito
******************/

import {ComponentFactoryResolver } from '@angular/core'

import { MessageService } from '@cfw-service/messageService';

export const Services: { [key: string]: { provide: any, deps: any[], useClass?: any } } = {
	'MessageService': {
		provide: MessageService,
		deps: [],
		useClass:MessageService
	},
	'ComponentFactoryResolver': {
		provide: ComponentFactoryResolver,
		deps: [],
		useClass:ComponentFactoryResolver
	},
}