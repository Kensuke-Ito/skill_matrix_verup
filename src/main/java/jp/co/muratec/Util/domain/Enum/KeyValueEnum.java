package jp.co.muratec.Util.domain.Enum;

import java.util.Arrays;
import java.util.function.Predicate;

public interface KeyValueEnum<E extends Enum<E>> {
 
    /**　コード(第一要素)値を返却する　*/
    String getId();
 
 
    /**　名称(第二要素)を返却する　*/
    String getName();
  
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
public enum LangEnum implements KeyValueEnum<LangEnum> {
    //「キー名(ID)」の構成
    key1("1","name1"),
    key2("2","name1"),
    key3("3","name1"),
    ;
    
    private final String id;
    private final String name;
    
    LangEnum(String id, String name) {
        this.id = id;
        this.name = name;
    }

    @Override
    public String getId() {
        return id;
    }
    @Override
    public String getName() {
        return name;
    }

    public static LangEnum toEnumByCode(String value) {
        return KeyValueEnum.toEnum(LangEnum.class, (LangEnum e) -> e.id.equals(value));      
    }
    public static LangEnum toEnumByName(String value) {
        return KeyValueEnum.toEnum(LangEnum.class, (LangEnum e) -> e.name.equals(value));      
    }

}
*/
