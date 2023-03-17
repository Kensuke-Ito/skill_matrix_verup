/******************
Author: Satoshi Ito
******************/

import { Component } from '@angular/core';
import { DialogCore } from "@cfw-ui/dialog/dialogCore";
import { Version } from '@cfw/version';

@Component({
	selector: 'frameworkInfo',
	templateUrl: './frameworkInfo.component.html',
	styleUrls: ["./frameworkInfo.component.css"],
})
export class FrameworkInfo extends DialogCore {

	version = Version.version;

	onOK() {
		this.hide();
	}
}
