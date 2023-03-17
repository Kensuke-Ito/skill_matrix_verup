package jp.co.muratec.Util.domain.Enum;

import java.util.Arrays;
import java.util.function.Predicate;

public interface CodeEnum<E extends Enum<E>> {
 
    /**　コード値を返却する　*/
    String getId();
 
  
    /**　指定Enumと同一のコード値か　*/
    default boolean equalsByCode(String code) {
        return getId().equals(code);
    }
 
    /**
     * ID→enumコンバータ
     * @param enumClass このインタフェースを継承したenumのクラスリテラル
     * @param p //比較処理(ラムダ式)
     * @exception IllegalArgumentException 未定義コードが指定された場合
     */
    public static <E extends Enum<E>> E toEnum(Class<E> enumClass, Predicate<E> p) {
        return Arrays
                .stream(enumClass.getEnumConstants())
                .filter(p)
                .findFirst()
                .orElseThrow(() -> new IllegalArgumentException());
    }  
}

/*
public enum sampleEnum implements CodeEnum<sampleEnum> {
	//「キー名(ID)」の構成
    key1("1"), 
    key2("2"), 
    key3("3"),
    ;
    
    private final String id;
    private sampleEnum(String id) {
        this.id = id;
    }
    @Override
    public String getId() {
        return id;
    }

    //ID to enum
    public static sampleEnum toEnum(String value) {
        return CodeEnum.toEnum(sampleEnum.class, (sampleEnum e) -> e.id.equals(value));      
    }
}
*/