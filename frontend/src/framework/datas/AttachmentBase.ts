/******************
Author: Satoshi Ito
******************/

export class AttachmentBase {
	_fileElement: File;
	_fileName: string;
	_fileSize: number;
	_fileData: string;
	_base64: string;

	get fileElement(): File { return this._fileElement; }
	set fileElement(a: File) { this._fileElement = a; }
	get fileName(): string { return this._fileName; }
	set fileName(a: string) { this._fileName = a; }
	get fileSize(): number { return this._fileSize; }
	set fileSize(a: number) { this._fileSize = a; }
	get fileData(): string { return this._fileData; }
	set fileData(a: string) { this._fileData = a; }
	get base64(): string { return this._base64; }
	set base64(a: string) { this._base64 = a; }

	public EncodeBase64(): Promise<any> {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.readAsDataURL(this._fileElement);
			reader.onload = () => {
				this._base64 = reader.result as string
				this._base64 = this._base64.substr(this._base64.indexOf(',') + 1);
				resolve(reader.result)
			};
			reader.onerror = error => reject(error);
		});
	}
}
