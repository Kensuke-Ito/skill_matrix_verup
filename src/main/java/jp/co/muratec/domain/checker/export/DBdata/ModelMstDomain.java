package jp.co.muratec.domain.checker.export.DBdata;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper=true)
public class ModelMstDomain extends ExportDomain {
	public String MDLCD;
	public String MDLNM; 
	public String ODR;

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
				MDLCD, MDLNM, 
				ODR, 
				DYSET, DYUPD, USRSET, USRUPD, PRGUPD
			);
	}
}