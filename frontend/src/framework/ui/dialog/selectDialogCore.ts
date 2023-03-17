/******************
Author: Satoshi Ito
******************/

import { Output, EventEmitter, Type, Injectable } from '@angular/core';
import { DialogCore } from './dialogCore';

@Injectable()
export abstract class SelectDialogCore<T> extends DialogCore {

	@Output() selected = new EventEmitter<any>();

	/**出力後の返却データ */
	private outputData: T;

	constructor() {
		super();
	}

	/**dialog表示処理 */
	open(): SelectDialogCore<T> {
		//表示
		if (!this.isAfterViewInit) {
			this.onAfterViewInit.subscribe(x => {
				this.dialog.open();
			});
		}
		else {
			this.dialog.open();
		}
		//自身を返却(subscribeさせるため)
		return this;
	}

	/**行選択された時 */
	navigateClick(data: T) {
		//出力変数に値をセット
		this.outputData = data;
	}

	/**行ダブルクリックされた時 */
	navigateDblclick(data: T) {
		//出力変数に値をセット
		this.outputData = data;
		//発火
		this.selected.emit();
		//閉じる
		this.hide();
	}

	/**OK処理 */
	onOK() {
		this.selected.emit();
		this.hide();
	}

	/**キャンセル処理 */
	onCancel() {
		this.hide();
	}

	/**選択完了後の返却データ取得 */
	GetOutputData(): T {
		return this.outputData;
	}
}
