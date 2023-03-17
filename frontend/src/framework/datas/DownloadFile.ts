import { ElementRef } from '@angular/core';

class Base64 {
	private symbols: string[] = [];
	private encodeMap: string[] = [];
	private decodeMap: { [id: string]: number } = {};
	public constructor() {
		this.initialize();
	}
	private initialize(): void {
		var startChar = "A".charCodeAt(0);
		for (var i = 0; i < 26; i++) {
			this.symbols.push(String.fromCharCode(startChar + i));
		}
		var startChar = "a".charCodeAt(0);
		for (var i = 0; i < 26; i++) {
			this.symbols.push(String.fromCharCode(startChar + i));
		}
		var startChar = "0".charCodeAt(0);
		for (var i = 0; i < 10; i++) {
			this.symbols.push(String.fromCharCode(startChar + i));
		}
		this.symbols.push("+", "/");
		this.encodeMap = [];
		for (var i = 0; i < this.symbols.length; i++) {
			this.encodeMap[i] = this.symbols[i];
		}
		this.decodeMap = {};
		for (var i = 0; i < this.symbols.length; i++) {
			this.decodeMap[this.symbols[i]] = i;
		}
		this.decodeMap["="] = null;
	}
	public decode(encoded: string): Uint8Array {
		if (encoded.length % 4 != 0) {
			throw "encoded.length must be a multiple of 4.";
		}
		var decoded: number[] = [];
		var map = this.decodeMap;
		for (var i = 0, len = encoded.length; i < len; i += 4) {
			var b0 = map[encoded[i]];
			var b1 = map[encoded[i + 1]];
			var b2 = map[encoded[i + 2]];
			var b3 = map[encoded[i + 3]];
			var d0 = ((b0 << 2) + (b1 >> 4)) & 0xff;
			decoded.push(d0);
			if (b2 == null) break; // encoded[i + 1] == "="
			var d1 = ((b1 << 4) + (b2 >> 2)) & 0xff;
			decoded.push(d1);
			if (b3 == null) break; // encoded[i + 2] == "="
			var d2 = ((b2 << 6) + b3) & 0xff;
			decoded.push(d2);
		}
		//return decoded;

		let uint = new Uint8Array(decoded.length);
		for (let idx = 0; idx < decoded.length; idx++) {
			uint[idx] = decoded[idx];
		}
		return uint;
	}
}

function toBlob(base64, mime) {
	var bin = atob(base64.replace(/^.*,/, ''));
	var buffer = new Uint8Array(bin.length);
	for (var i = 0; i < bin.length; i++) {
		buffer[i] = bin.charCodeAt(i);
	}
	// Blobを作成
	try {
		var blob = new Blob([buffer.buffer], {
			type: mime
		});
	} catch (e) {
		return false;
	}
	return blob;
}
export function saveDownloadFile(aTag: ElementRef, attachment, fileName: string) {
	let mime = "application/octet-stream;";

	attachment = decodeURIComponent(attachment);

	if (navigator.msSaveOrOpenBlob) {
		// IE
		let base64 = new Base64();
		let uint8 = base64.decode(attachment);
		let blob = new Blob([uint8], { type: mime })
		navigator.msSaveOrOpenBlob(blob, fileName);
	} else {
		// IE以外
		let blob = toBlob(attachment, mime);

		aTag.nativeElement.download = `${fileName}`;
		aTag.nativeElement.href = URL.createObjectURL(blob);
		aTag.nativeElement.click();
	}
}

export interface IFile {
	fileElement: string;
}
