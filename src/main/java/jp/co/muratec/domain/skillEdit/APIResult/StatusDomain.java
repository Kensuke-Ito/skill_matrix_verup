package jp.co.muratec.domain.skillEdit.APIResult;

import lombok.Data;

//ステータス情報
@Data
public class StatusDomain {

	public int stsCd;
	public String stsNm;
	public String evalSyain; //指定済の評価者の社員番号

}
