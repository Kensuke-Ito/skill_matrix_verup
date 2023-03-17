export class MuratecGridConfig {
	/** 表示項目設定 */
	columns: Array<MuratecGridConfig.ColumnConfig>;

	/** 表示件数 (All の場合は 0)*/
	pageSize: number;
}

export namespace MuratecGridConfig {
	/** カラム設定 */
	export class ColumnConfig {

		/** カラム定義id */
		id: string;

		/** 横幅 */
		width: number;
	}
}
