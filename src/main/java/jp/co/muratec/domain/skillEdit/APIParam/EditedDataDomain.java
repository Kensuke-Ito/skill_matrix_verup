package jp.co.muratec.domain.skillEdit.APIParam;

import lombok.Data;
import java.util.List;

/**
 * 編集されたデータの受取
 */
@Data
public class EditedDataDomain {
	
	//条件群
	String targetUserId; //対象ユーザ
	int year;
	int LCCD;
	int CLSCD; 
	int MDLCD;
	String lang;
	
	//データ
	List<SkillStatusDomain> skillDataList;

	//「申請時」「評価者変更時の変更先」の評価者
	String newEvaluator;
	
	//評価者画面からのPostの場合はtrue、被評価者画面からのPostの場合はfalse
	boolean byEvaluator;
	
	/**
	 * どのボタンからPOSTされたか？ 
     * 数値とボタンの対応関係はRequestTypeEnum参照
	 */
	int reqType;
	/**
	 * どのボタンからPOSTされたか？ 
	 */
	public RequestTypeEnum getReqType(){
		return RequestTypeEnum.toEnum(reqType);
	}

}
