package jp.co.muratec.domain.skillEdit.APIParam;

import jp.co.muratec.Util.domain.Enum.CodeEnum;

/**
 * frontendで押下されたボタン(要求処理)の列挙
 * 保存:0,
 * 申請:1, 
 * 承認:2, 
 * 返却:3, 
 * 評価者変更:4
 */
public enum RequestTypeEnum implements CodeEnum<RequestTypeEnum> {
	//「キー名(ID)」の構成
    
    /** 保存 */
	asSave("0"),
    /** 申請 */
	asApply("1"),
    /** 承認 */
	asApprove("2"),
    /** 返却 */
	asRetract("3"),
    /** 評価者変更 */
	asEvaluatorChange("4"),
    ;
    
    private final String id;
    private RequestTypeEnum(String id) {
        this.id = id;
    }
    @Override
    public String getId() {
        return id;
    }

    /** ID→enumコンバータ */
    public static RequestTypeEnum toEnum(int _value) {
        String value = String.valueOf(_value);
        return CodeEnum.toEnum(RequestTypeEnum.class, (RequestTypeEnum e) -> e.id.equals(value));      
    }
}