/******************
Author: Satoshi Ito
******************/

import { Component, ViewChild, Output, EventEmitter, AfterViewInit } from '@angular/core';
import { DialogComponent } from './dialog.component';
import { DialogCore } from './dialogCore';

/**MessageDialogの操作種類 */
export enum MessageDialogType {
	Ok,
	OkCancel,
	YesNo,
	YesNoCancel,
	exportLogOk
}
/**選択された操作 */
export enum DialogResultType {
	Ok,
	Cancel,
	Yes,
	No,
	exportLogOk
}
/**Iconの種類 */
export enum MessageIconType {
	none,
	Info,
	Question,
	Warning,
	Error,
}

@Component({
	selector: 'message-dialog',
	templateUrl: './message-dialog.component.html',
	styleUrls: ["./message-dialog.component.css"],
})
export class MessageDialog extends DialogCore {

	@ViewChild('dialog') dialog: DialogComponent;

	protected selected = new EventEmitter<DialogResultType>();
	protected isSelected: boolean;

	public messageDialogTypeList = MessageDialogType;
	public messageIconTypeList = MessageIconType;
	protected Title: string;
	protected Message: string;
	protected OpenType: MessageDialogType;
	protected IconType: MessageIconType;

	get title(): string {
		return this.Title;
	}
	get message(): string {
		return this.Message;
	}
	get openType(): MessageDialogType {
		return this.OpenType;
	}
	get iconType(): MessageIconType {
		return this.IconType;
	}

	static DialogType = MessageDialogType;
	static ResultType = DialogResultType;
	static IconType = MessageIconType;

	constructor() {
		super();
	}

	/**dialog表示処理
	 * @param title タイトル(aやscriptタグ以外のhtmlソース使用可)
	 * @param message 表示メッセージ(aやscriptタグ以外のhtmlソース使用可)
	 * @param type ダイアログ操作タイプ
	 * @param icon dialogに表示するアイコン
	*/
	open(title?: string, message?: string, type?: MessageDialogType, icon?: MessageIconType): EventEmitter<DialogResultType> {

		if (!this.isAfterViewInit) {
			this.onAfterViewInit.subscribe(x => {
				this.show(title, message, type, icon)
			});
		}
		else {
			this.show(title, message, type, icon)
		}
		return this.selected;
	}

	ngAfterViewInit() {
		setTimeout(() => {
			this.isAfterViewInit = true;
			this.onAfterViewInit.next(true);
			this.onAfterViewInit.complete
		});
	}

	protected show(title?: string, message?: string, type?: MessageDialogType, icon?: MessageIconType) {
		this.isSelected = false;

		this.Title = title;
		this.Message = message;
		this.OpenType = type;
		this.IconType = icon;

		//xボタンで閉じた場合キャンセル扱いにする
		this.dialog.onClose.subscribe(() => {
			if (this.isSelected == false) {
				this.onCancel();
			}
		}, error => {
			console.error(error);
		});

		this.dialog.open();
	}

	protected onOK() {
		this.isSelected = true;
		this.hide();
		this.selected.emit(DialogResultType.Ok);
	}

	protected onYes() {
		this.isSelected = true;
		this.hide();
		this.selected.emit(DialogResultType.Yes);
	}

	protected onNo() {
		this.isSelected = true;
		this.hide();
		this.selected.emit(DialogResultType.No);
	}

	protected onCancel() {
		this.isSelected = true;
		this.hide();
		this.selected.emit(DialogResultType.Cancel);
	}

	public onExportLogOk(callback: Function) {
		this.selected.emit(DialogResultType.exportLogOk);
	}
}
