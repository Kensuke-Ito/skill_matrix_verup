/******************
Author: Satoshi Ito
******************/

import { LangElem } from './LangElem';
import { environment } from 'environments/environment';

export class LanguageCore {
	languages: LangElem[];
	constructor() {
		this.languages = [];
	}
	public setDefaultLangage() {
		try {
			environment['externalSystem']['lang'].forEach((element) => {
				this.languages.push(new LangElem(element['text'], element['value']));
			});
			if (this.languages.length == 0) {
				this.languages.push(new LangElem("日本語", "ja"));
				this.languages.push(new LangElem("English", "en"));
				this.languages.push(new LangElem("简体", "zh"));
				this.languages.push(new LangElem("繁體", "zw"));
				//this.languages.push(new LangElem("한글","ko"));
			}
		}
		catch (e) {
			console.error(e);
		}
	}
}