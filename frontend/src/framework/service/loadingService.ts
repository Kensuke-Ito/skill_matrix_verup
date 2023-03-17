/******************
Author: Satoshi Ito
******************/

import { Injectable, ComponentFactoryResolver, ViewContainerRef, ComponentRef, Injector, ApplicationRef, EmbeddedViewRef } from '@angular/core';
import { Http, Response } from "@angular/http";
import { Observable } from "rxjs";
import 'rxjs/add/operator/map';
import { LoadingComponent } from "@cfw-ui/loading/loading.component";

@Injectable()
export class LoadingService {

	constructor(
		private injector: Injector,
		private componentFactoryResolver: ComponentFactoryResolver,
		private applicationRef: ApplicationRef
	) { }

	public show(): ComponentRef<LoadingComponent> {
		const componentRef = this.componentFactoryResolver.resolveComponentFactory(LoadingComponent).create(this.injector);
		this.applicationRef.attachView(componentRef.hostView);

		// Get DOM element from component
		const domElem = (componentRef.hostView as EmbeddedViewRef<any>)
			.rootNodes[0] as HTMLElement;
		// Append DOM element to the body
		document.body.appendChild(domElem);

		return componentRef;
	}

}