package jp.co.muratec.Util.domain;

import java.text.SimpleDateFormat;
import java.util.Date;
import jp.co.muratec.Util.domain.Enum.CodeEnum;

/**
 * Date:'YYYYMMDD', DateSplitted:'YYYY/MM/DD', 
 * Time:'YYYYMMDDHHmmSS', TimeSplitted:'YYYY/MM/DD HH:mm:SS'
 */
public enum DateGetEnum implements CodeEnum<DateGetEnum>{
	/**
	 * YYYYMMDD
	 */
	Date("yyyyMMdd"),
	/**
	 * YYYY/MM/DD
	 */
	DateSplitted("yyyy/MM/dd"),
	/**
	 * YYYYMMDDHHmmSS
	 */
	Time("yyyyMMddHHmmss"),
	/**
	 * YYYY/MM/DD HH:mm:SS
	 */
	TimeSplitted("yyyy/MM/dd HH:mm:ss")

    ;

    public String getNowTime(){
		Date date1 = new Date();
		SimpleDateFormat sdf1 = new SimpleDateFormat(id);

        return sdf1.format(date1);
    }

    private final String id;
    private DateGetEnum(String id) {
        this.id = id;
    }
    @Override
    public String getId() {
        return id;
    }

    /** ID→enumコンバータ */
    public static DateGetEnum toEnum(String _value) {
        String value = _value;
        return CodeEnum.toEnum(DateGetEnum.class, (DateGetEnum e) -> e.id.equals(value));      
    }


    
}
