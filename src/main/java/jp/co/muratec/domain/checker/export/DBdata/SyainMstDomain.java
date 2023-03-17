package jp.co.muratec.domain.checker.export.DBdata;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper=true)
public class SyainMstDomain extends ExportDomain {
	public String SYAIN;
	public String USRNM;
	public String BUSYONO;
	public String BUSYONO2;
	public String MAIL;
	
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
				SYAIN, USRNM, 
				BUSYONO, BUSYONO2, MAIL, 
				DYSET, DYUPD, USRSET, USRUPD, PRGUPD
			);
	}
}
