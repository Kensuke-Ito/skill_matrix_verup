
import {merge as observableMerge, interval as observableInterval, from as observableFrom,  Observable } from 'rxjs';

import {tap, take} from 'rxjs/operators';
import {
	Component,
	HostListener,
	Output,
	EventEmitter,
	Input,
} from "@angular/core";
import { AttachmentBase } from "@cfw/datas/AttachmentBase";
import "rxjs/add/operator/delay";

declare var $: any;

@Component({
	selector: "attachment-content",
	templateUrl: "./attachment.component.html",
	styleUrls: [`./attachment.component.css`],
})
export class AttachmentContentComponent {
	protected _editingAttachment: AttachmentBase;
	protected _isEncoding: boolean;
	protected _isViewEncodingText: boolean;

	get editingAttachment(): AttachmentBase {
		return this._editingAttachment;
	}
	set editingAttachment(a: AttachmentBase) {
		this._editingAttachment = a;
	}
	get isEncoding(): boolean {
		return this._isEncoding;
	}
	get isViewEncodingText(): boolean {
		return this._isViewEncodingText;
	}

	@Output()
	nowAttachFileName: EventEmitter<string> = new EventEmitter<string>();

	@Input() acceptFiles: string = null;

	// Init ---------------------------------------------------------------------------------------------------

	ngOnInit(): void {
		this._editingAttachment = new AttachmentBase();
		this._editingAttachment.fileName = "";
		this._editingAttachment.fileData = "";
		this._editingAttachment.fileElement = null;
		this._editingAttachment.base64 = "";
	}

	// UI ---------------------------------------------------------------------------------------------------

	/**ファイル選択よりファイル決定時イベント */
	onChangeFile(): void {
		// ファイルが入力されている場合
		if ($("#selectLocalFileButton").val() != "") {
			var fileData = $("#selectLocalFileButton").val();
			var fileElement = (<HTMLInputElement>(
				window.document.getElementById("selectLocalFileButton")
			)).files[0];
			var fileName = fileElement.name;

			if (fileElement == null || fileElement == undefined) return;

			if (fileElement.size == 0) return;

			this._editingAttachment.fileName = fileName;
			this._editingAttachment.fileElement = fileElement;
			this._editingAttachment.fileData = fileData;
			this._editingAttachment.fileSize = fileElement.size;

			this.setBase64File();
		}
		// ファイルが入力されていない場合
		else {
			// this.editingAttachment.fileName = "";
		}
	}

	/**編集対象ファイルをセットする */
	setEditingAttachment(temp: AttachmentBase) {
		this._editingAttachment = Object.assign(new AttachmentBase(), temp);
	}

	/**登録前ファイルのinstanceを複製して取得する */
	attachmentAssign(): AttachmentBase {
		return Object.assign({}, this._editingAttachment);
	}

	// Business Logic ---------------------------------------------------------------------------------------------------

	/**初期化 */
	public resetInputForm(newFileInstance: AttachmentBase): void {
		// input type=fileの初期化
		$("#selectLocalFileButton").get(0).value = "";

		// 編集用入力欄の初期化
		this._editingAttachment = new AttachmentBase();
		this._editingAttachment.fileName = "";
		this._editingAttachment.fileData = "";
		this._editingAttachment.fileElement = null;
		this._editingAttachment.base64 = "";
	}

	/**入力フォームが空かどうか */
	public isInputFormEmpty(): boolean {
		var inputFileValue = $("#selectLocalFileButton").get(0).value;
		if (
			inputFileValue != "" &&
			inputFileValue != null &&
			inputFileValue != undefined
		)
			return false;

		if (this._editingAttachment != null) {
			if (
				this._editingAttachment.fileName != "" &&
				this._editingAttachment.fileName != null &&
				this._editingAttachment.fileName != undefined
			)
				return false;

			if (
				this._editingAttachment.fileData != "" &&
				this._editingAttachment.fileData != null &&
				this._editingAttachment.fileData != undefined
			)
				return false;

			if (this._editingAttachment.fileElement != null) return false;

			if (this._editingAttachment.base64 != "") return false;
		}
		return true;
	}

	//ドラッグ&ドロップ
	@HostListener("drop", ["$event"])
	public onDrop(event: any): void {
		this._preventAndStop(event);
		$("#dropArea").css("border", "1px dashed gray");
		var files = (<DragEvent>event).dataTransfer.files;

		if (files[0].size == 0) return;

		this._editingAttachment.fileElement = files[0];
		this._editingAttachment.fileName = this._editingAttachment.fileElement.name;
		this._editingAttachment.fileSize = this._editingAttachment.fileElement.size;

		this.setBase64File();
	}

	private setBase64File() {
		try {
			this.nowAttachFileName.emit(this._editingAttachment.fileName);

			this._isEncoding = true;

			this._editingAttachment.base64 = "";

			const changeBase64 = observableFrom(
				this._editingAttachment.EncodeBase64()
			);

			const changeEncoding = observableInterval(300).pipe(
				take(1),
				tap(() => {
					if (!this._editingAttachment.base64) {
						this._isViewEncodingText = true;
					}
				}),);

			observableMerge(changeBase64, changeEncoding).subscribe(
				() => {},
				(error) => {
					this._isEncoding = false;
					this._isViewEncodingText = false;
				},
				() => {
					this._isEncoding = false;
					this._isViewEncodingText = false;
				}
			);
		} catch (err) {
			this._isEncoding = false;
			this._isViewEncodingText = false;
		}
	}

	protected _preventAndStop(event: any): any {
		event.preventDefault();
		event.stopPropagation();
	}

	public changeColor() {
		event.preventDefault();
		$("#dropArea").css("border", "1px dashed red");
	}

	public changeDefault() {
		event.preventDefault();
		$("#dropArea").css("border", "1px dashed gray");
	}
}
