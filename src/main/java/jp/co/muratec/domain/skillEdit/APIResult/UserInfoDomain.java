package jp.co.muratec.domain.skillEdit.APIResult;

import lombok.Data;

//個人スキル入力画面表示データのユーザ情報
@Data
public class UserInfoDomain {
	public String SYAIN;
	public String USRNM;
	public String DPMNM;
	public String JIGYOSYONM;
	public String JIGYOSYONM2;
	public String BUSYONM;

	public String SYKI;
	
	/**
	 * 社員種別(1:社員 2:協力会社社員)
	 */
	public int employeeKind;
}
