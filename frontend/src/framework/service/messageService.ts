/******************
Author: Satoshi Ito
******************/

import { Injectable, EventEmitter, ComponentFactoryResolver, ViewContainerRef, Injector, ApplicationRef, EmbeddedViewRef } from '@angular/core'
import { Observable } from "rxjs";
import { MessageDialog, MessageDialogType, DialogResultType, MessageIconType } from "@cfw-ui/dialog/message-dialog.component";

@Injectable()
export class MessageService {

	constructor(
		private injector: Injector,
		private componentFactoryResolver: ComponentFactoryResolver,
		private applicationRef: ApplicationRef
	) {
	}

	public open(title: string, message: string, type: MessageDialogType, icon: MessageIconType = MessageIconType.none): EventEmitter<DialogResultType> {
		const componentRef = this.componentFactoryResolver.resolveComponentFactory(MessageDialog).create(this.injector);
		this.applicationRef.attachView(componentRef.hostView);

		// Get DOM element from component
		const domElem = (componentRef.hostView as EmbeddedViewRef<any>)
			.rootNodes[0] as HTMLElement;
		// Append DOM element to the body
		document.body.appendChild(domElem);

		componentRef.instance.dialog.onClose.subscribe(() => {
			componentRef.destroy();
		});

		componentRef.instance.dialog.isShowLoading = false;

		return componentRef.instance.open(
			title,
			message,
			type,
			icon
		);
	}

	public openReturnComponent(): MessageDialog {
		const componentRef = this.componentFactoryResolver.resolveComponentFactory(MessageDialog).create(this.injector);
		this.applicationRef.attachView(componentRef.hostView);

		// Get DOM element from component
		const domElem = (componentRef.hostView as EmbeddedViewRef<any>)
			.rootNodes[0] as HTMLElement;
		// Append DOM element to the body
		document.body.appendChild(domElem);

		componentRef.instance.dialog.onClose.subscribe(() => {
			componentRef.destroy();
		});

		componentRef.instance.dialog.isShowLoading = false;

		return componentRef.instance;
	}
}