/******************
Author: Satoshi Ito
******************/

import { Injectable, ComponentFactoryResolver, ViewContainerRef, Type, ComponentRef, Injector, ApplicationRef, EmbeddedViewRef  } from '@angular/core'
import { Observable } from "rxjs";
import { DialogCore } from "@cfw-ui/dialog/dialogCore";

@Injectable()
export class DialogService {

	constructor(
		private injector: Injector,
		private componentFactoryResolver: ComponentFactoryResolver,
		private applicationRef: ApplicationRef
	) { }

	public Instantiate(compType: Type<DialogCore>,isMoveable:boolean=true): ComponentRef<any> {
		const componentRef = this.componentFactoryResolver.resolveComponentFactory(compType).create(this.injector);
		this.applicationRef.attachView(componentRef.hostView);

		// Get DOM element from component
		const domElem = (componentRef.hostView as EmbeddedViewRef<any>)
			.rootNodes[0] as HTMLElement;
		// Append DOM element to the body
		document.body.appendChild(domElem);

		componentRef.instance.dialog.isMoveable = isMoveable;

		componentRef.instance.dialog.onClose.subscribe(() => {
			componentRef.destroy();
		});

		return componentRef;
	}
	// public Instantiate(vcr: ViewContainerRef, compType: Type<DialogCore>,isMoveable:boolean=true): ComponentRef<any> {
	// 	const componentFactory = this.componentFactoryResolver.resolveComponentFactory(compType);
	// 	const componentRef = vcr.createComponent(componentFactory);

	// 	componentRef.instance.dialog.isMoveable = isMoveable;

	// 	componentRef.instance.dialog.onClose.subscribe(() => {
	// 		componentRef.destroy();
	// 	});

	// 	return componentRef;
	// }

}