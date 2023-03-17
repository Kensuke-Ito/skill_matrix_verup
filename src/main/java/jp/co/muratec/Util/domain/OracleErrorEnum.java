package jp.co.muratec.Util.domain;

import jp.co.muratec.Util.domain.Enum.CodeEnum;

public enum OracleErrorEnum implements CodeEnum<OracleErrorEnum> {
	//「キー名(ID)」の構成
    UserNotFound("20001"), 
    //Update("2"), 
    //Delete("3"),
    ;
    
    private final String id;
    private OracleErrorEnum(String id) {
        this.id = id;
    }
    @Override
    public String getId() {
        return id;
    }

    /** ID→enumコンバータ */
    public static OracleErrorEnum toEnum(int _value) {
        String value = String.valueOf(_value);
        return CodeEnum.toEnum(OracleErrorEnum.class, (OracleErrorEnum e) -> e.id.equals(value));      
    }
}