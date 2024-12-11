
import { MstColumnSearchTargetCondition } from "@app/data/manage/mst-column/mst-column-search-condition";
export class MstColumnDetailData {
	/** 対象マスタテーブル */
	target: MstColumnSearchTargetCondition;
	/** マスタデータID */
	columnId: string;
	//日本語
	columnNameJA: string;
	//英語
	columnNameEN: string;
	//簡体
	columnNameZH: string;
	///繁体
	columnNameZW: string;
	odr: string;
	lcList;
	businessNo: number;
}