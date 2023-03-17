package jp.co.muratec.domain.importExcel;

import java.lang.reflect.Field;

import lombok.Data;

@Data
public class ManualExcelData {
	private String manualSeq;
	private String manualName;
	private String manualUrl;
	private String actionFlag;
	private String lang;
	
	public boolean checkNull() throws IllegalAccessException {
        for (Field f : getClass().getDeclaredFields()) {
        	if (!f.get(this).equals(""))
                return false;
        }  
        return true;            
	}
}
