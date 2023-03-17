import { Component, OnInit } from "@angular/core";

@Component({
	selector: "app-ag-grid-chkbox-renderer",
	templateUrl: "./ag-grid-chkbox-renderer.component.html",
	styleUrls: ["./ag-grid-chkbox-renderer.component.css"],
})
export class AgGridChkboxRendererComponent implements OnInit {
	params;
	/** チェックボックス　チェック状態 */
	isShowCheck: boolean = false;
	/** チェックボックス 非活性 */
	isDisabled: boolean = false;

	constructor() {}

	ngOnInit() {}

	agInit(params): void {
		this.params = params;
		this.isShowCheck = params.value;
		this.isDisabled =
			!params.active || !params.data[params.columnName + "Active"];
	}

	refresh(params?: any): boolean {
		return true;
	}

	onClick($event) {
		if (!this.isDisabled) {
			if (this.params.onClick instanceof Function) {
				//親Componentに送信する情報はここに詰める
				const params = {
					event: $event,
					rowData: this.params.node.data,
					// ここ
				};
				this.params.onClick(params);
			}
		}
	}
}
