package jp.co.muratec.domain.importExcel;

import java.lang.reflect.Field;

import lombok.Data;

@Data
public class SkillTargetBusyoExcelData {
	private String id;
	private String busyoName;
	private String actionFlag;
	
	public boolean checkNull() throws IllegalAccessException {
        for (Field f : getClass().getDeclaredFields()) {
        	if (!f.get(this).equals(""))
                return false;
        }  
        return true;            
    }
}
