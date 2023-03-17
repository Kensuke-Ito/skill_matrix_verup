package jp.co.muratec.domain.checker.export.DBdata;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper=true)
public class BusyoMstDomain extends ExportDomain {
	public String BUSYONO;
	public String BUSYOMEI; 
	public String DPMCD;
	public String DPMNM;
	public String OFFICECD;
	public String OFFFICENM;
	public String ODR;
	public String YUKANFLG;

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
				BUSYONO, BUSYOMEI, 
				DPMCD, DPMNM, 
				OFFICECD, OFFFICENM, 
				ODR, YUKANFLG, 
				DYSET, DYUPD, USRSET, USRUPD, PRGUPD
			);
	}
}