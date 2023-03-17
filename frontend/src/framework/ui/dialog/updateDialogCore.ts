/******************
Author: Satoshi Ito
******************/

import { Output, EventEmitter, Type, OnChanges } from '@angular/core';
import { DialogCore } from './dialogCore';

export abstract class UpdateDialogCore<T> extends DialogCore implements OnChanges {

	/**処理結果件数*/
	@Output() updated = new EventEmitter<number>();
	submittable = false;

	/**更新処理区分 */
	protected updateType: UpdateType;
	/**Enumを利用可能にする */
	protected updateTypeList = UpdateType;

	/**更新対象データ */
	data: T;

	protected updateCount: number;

	constructor() {
		super();
	}

	/**画面更新系の処理 */
	ngOnChanges() { }

	/**dialog表示処理 */
	open(updateType?: UpdateType, data?: T): UpdateDialogCore<T> {

		//処理区分を受け取る
		this.updateType = updateType;

		//処理対象データを受け取る
		this.data = data === null ? null : Object.assign({}, data);
		this.ngOnChanges();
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

	/**登録処理実行 */
	protected UpdateExecute() {

		this.submittable = false;

		this.UpdateProcess();

		if (this.isSubmitToHide) {
			this.hide();
		}
	}

	/**登録内部処理 */
	protected abstract UpdateProcess();

	/**登録成功 */
	protected UpdateSuccee(count: number) {
		//alert(this.infoMsgUpdateCompleted);
		this.updated.emit(count);
		this.submittable = true;
	}

	/**入力チェック失敗 */
	protected InputInvalid() {
		return;
	}

	/**登録失敗 */
	protected UpdateFail() {
		this.updated.emit(-1);
		this.submittable = true;
	}

	/**登録ボタン押下 */
	onSubmit() {
		this.UpdateExecute();
	}

	/**キャンセル処理 */
	onCancel() {
		this.hide();
	}

	/**完了したデータ更新件数取得 */
	GetUpdateCount(): number {
		return this.updateCount;
	}
}
export enum UpdateType {
	Insert,
	Update,
	Delete,
}
