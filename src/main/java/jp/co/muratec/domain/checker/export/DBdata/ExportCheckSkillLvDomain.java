package jp.co.muratec.domain.checker.export.DBdata;

import lombok.Data;
import lombok.EqualsAndHashCode;

/**
 * DB取得データ+レベル計算結果
 * (レベル計算結果はjava側で処理)
 */
@Data
@EqualsAndHashCode(callSuper=true)
public class ExportCheckSkillLvDomain extends ExportDomain {
	public String USRID;
	public String USRNM;
	public String LCCD;
	public String LCNM;
	public String CLSCD;
	public String CLSNM;
	public String MDLCD;
	public String MDLNM;
	public String WRKCD;
	public String WRKNM;
	public String PTCD;
	public String PTNM;
	public String SKLCD;
	public String SKLNM;
	public String SKLDTL;
	public String YEAR;
	/** 達成済スキルかどうかの判定用フィールド(期初チェック済=1、未達成=0)
	 *  (レベル計算時に使用する=達成済スキル数カウント用)
	 * @return 達成済=1, 未達成=0
	*/
	public Integer HASSKL;
	public String DYTGT;
	public String DYRST;
	public String DYTRNG;
	public String DYVRTRNG;
	public int level;
	public String departmentName;
	public String officeName;
	public String busyoNameA;
	public String busyoNameB;
	/**
	 * 画面表示用CSV出力文字列を生成する
	 * @return CSV形式の文字列
	 */
	public String toCSV(){
		return _toCSV(
				USRID, 
				USRNM, 
				LCCD, 
				LCNM, 
				CLSCD, 
				CLSNM, 
				MDLCD, 
				MDLNM, 
				String.valueOf(level), 
				YEAR,
				WRKCD, 
				WRKNM, 
				SKLCD, 
				SKLNM, 
				SKLDTL, 
                String.valueOf(HASSKL),
				DYTGT, 
				DYRST,
				DYTRNG,
				DYVRTRNG,
				departmentName,
				officeName,
				busyoNameA,
				busyoNameB
			);
	}
}
