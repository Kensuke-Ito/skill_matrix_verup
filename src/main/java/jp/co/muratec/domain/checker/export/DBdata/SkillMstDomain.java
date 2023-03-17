package jp.co.muratec.domain.checker.export.DBdata;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper=true)
public class SkillMstDomain extends ExportDomain {
	public String SKLCD;
	public String SKLNM; 
	public String SKLDTL;
	
	public String LCCD;
	public String CLSCD; 
	public String MDLCD;
	public String WRKCD; 
	public String PTCD;
	
	public String DYENABLE; 
	public String ODR;
	/**
	 * 「フラグ」列
	 */
	public String BUSYONM;
	public String MNLCNT;

	public String DYSET;
	public String DYUPD;
	public String USRSET;
	public String USRUPD;
	public String PRGUPD;


	/**
	 * 各メンバ変数をカンマ区切りの文字列として結合します。
	 * @return カンマ区切りの文字列
	 */
	public String toCSV(){
		return _toCSV(
				SKLCD, SKLNM, SKLDTL, 
				LCCD, CLSCD, MDLCD, WRKCD, PTCD, 
				DYENABLE, ODR, 
				MNLCNT, BUSYONM, 
				DYSET, DYUPD, USRSET, USRUPD, PRGUPD
			);
	}
}