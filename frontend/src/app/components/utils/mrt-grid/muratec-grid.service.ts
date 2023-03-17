import { MuratecGridComponent } from './muratec-grid.component';
import { MuratecGridConfig } from './muratec-grid-config';

export class MuratecGridService {

	/**
	 * カラムId配列を取得 (カラム定義 --> カラムId)
	 * @param columnDefs
	 */
	public static findColumnIdsFrom<T>(columnDefs: Array<MuratecGridComponent.ColumnDefinition<T>>): Array<string> {
		return columnDefs.map(def => def.id);
	}

	/**
	 * カラム定義を取得 (カラムId --> カラム定義)
	 * @param columnIds
	 * @param columnDefs
	 */
	public static findColumnDefsMatches<T>(
		columnIds: Array<string>,
		columnDefs: Array<MuratecGridComponent.ColumnDefinition<T>>
	): Array<MuratecGridComponent.ColumnDefinition<T>> {

		if (!columnIds) { return []; }

		return columnDefs.filter((col) => {
			return columnIds.find(id => id === col.id);
		});
	}

	/**
	 * 対象項目に無い項目名を取得
	 * @param columns
	 * @param targetColumnIds
	 */
	public static getNoColumnIds(columnIds: Array<string>, targetColumnIds: Array<string>): Array<string> {
		if (!columnIds) { return []; }

		const noColumnIds = new Array<string>();
		targetColumnIds.forEach(targetColumnId => {
			const def = columnIds.find(columnId => columnId === targetColumnId);
			if (!def) {
				noColumnIds.push(targetColumnId);
			}
		});
		return noColumnIds;
	}

	/**
	 * 項目幅を追加したカラム定義を取得 (カラムId --> カラム定義)
	 * @param columns
	 * @param columnDefs
	 */
	public static findColumnDefsMatchesAddWidth<T>(
		columns: Array<MuratecGridConfig.ColumnConfig>,
		columnDefs: Array<MuratecGridComponent.ColumnDefinition<T>>
	): Array<MuratecGridComponent.ColumnDefinition<T>> {
		if (!columns) { return []; }

		const foundDefs = new Array<MuratecGridComponent.ColumnDefinition<T>>();
		columns.forEach(column => {
			const def = columnDefs.find(defs => defs.id === column.id);
			if (def) {
				if (column.width) {
					def.width = column.width;
				}
				foundDefs.push(def);
			}
		});
		return foundDefs;
	}

	/**
	 * カラム定義の項目幅を更新 (カラムId --> カラム定義)
	 * @param columns
	 * @param columnDefs
	 */
	public static updateWidthColumnDefsMatches<T>(
		columns: Array<MuratecGridConfig.ColumnConfig>,
		columnDefs: Array<MuratecGridComponent.ColumnDefinition<T>>
	): Array<MuratecGridComponent.ColumnDefinition<T>> {
		if (!columns) { return columnDefs; }

		const newDefs = new Array<MuratecGridComponent.ColumnDefinition<T>>();
		columnDefs.forEach(def => {
			const column = columns.find(item => item.id === def.id);
			if (column) {
				if (column.width) {
					def.width = column.width;
				}
			}
			newDefs.push(def);
		});
		return newDefs;
	}
}
