package jp.co.muratec.domain.importExcel;

import java.lang.reflect.Field;

import lombok.Data;

@Data
public class SkillRegisterExcelData {
	private String lcNm;
	private String clsNm;
	private String mdlNm;
	private String wrkNm;
	private String ptNm;
	private String sklCd;
	private String odr;
	private String dyEnable;
	private String 	requiredFlg;

	private String skillNameJA;
	private String skillDetailJA;
	private String skillNameEN;
	private String skillDetailEN;
	private String skillNameZH;
	private String skillDetailZH;
	private String skillNameZW;
    private String skillDetailZW;
    private String actionFlag;
    
    public boolean checkNull() throws IllegalAccessException {
        for (Field f : getClass().getDeclaredFields()) {
        	if (!f.get(this).equals(""))
                return false;
        }  
        return true;            
    }
}
