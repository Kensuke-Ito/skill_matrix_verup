
import { MstColumnSearchTargetCondition } from "@app/data/manage/mst-column/mst-column-search-condition";
export class MstColumnGridData {
	/** 対象マスタテーブル */
	target: MstColumnSearchTargetCondition;
	targetNm?;
	/** 項目管理番号 */
	columnId: string;
	/** 項目名 */
	colName: string;
	/** 表示順 */
	odr: string;
	/** 更新日 */
	dyupd: string;
	/** 更新者 */
	usrupd: string;
	lcName : string;
	lcList;
	columnNameJA: string;
	columnNameEN: string;
	columnNameZH: string;
	columnNameZW: string;
	// 事業所No
	businessNo: string;
}