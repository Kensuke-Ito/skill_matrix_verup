package jp.co.muratec.service.importExcel;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.apache.poi.ss.usermodel.CellType;
import org.apache.poi.ss.util.CellReference;
import org.apache.poi.xssf.usermodel.XSSFCell;
import org.apache.poi.xssf.usermodel.XSSFRow;

public class CommonExcelFunc {
	public static boolean checkByteAndLen(String s, int b, int len) throws Exception {
    	if(s != null ) {
    		if(s.length() > len) return true;
    		s = s.trim();
    		for(int l = 0; l< s.length();l++) {
    			if(s.length() > 0 && s.substring(0,1).equals("　")) {
        			s=s.substring(1,s.length());
        		}else {
        			break;
        		}
    		}
    		for(int l = 0; l< s.length();l++) {
    			if(s.length() > 0 && s.substring(s.length()-1,s.length()).equals("　")) {
    				 s=s.substring(0,s.length()-1);
        		}else {
        			break;
        		}
    		}
    		byte[] utf8 = s.getBytes("UTF-8");
            if (utf8.length < b) b = utf8.length;
            int i = 0;
            while (i < utf8.length) {
              if ((utf8[i] & 0x80) == 0) i += 1;
              else if ((utf8[i] & 0xE0) == 0xC0) i += 2;
              else if ((utf8[i] & 0xF0) == 0xE0) i += 3;
              else { i += 4;}
            }
            return (i > b );
    	}else {
    		return true;
    	}
        
    }
	
	public static boolean checkByte(String s, int b) throws Exception {
    	if(s != null ) {
    		s = s.trim();
    		for(int l = 0; l< s.length();l++) {
    			if(s.length() > 0 && s.substring(0,1).equals("　")) {
        			s=s.substring(1,s.length());
        		}else {
        			break;
        		}
    		}
    		for(int l = 0; l< s.length();l++) {
    			if(s.length() > 0 && s.substring(s.length()-1,s.length()).equals("　")) {
    				 s=s.substring(0,s.length()-1);
        		}else {
        			break;
        		}
    		}
    		byte[] utf8 = s.getBytes("UTF-8");
            if (utf8.length < b) b = utf8.length;
            int i = 0;
            while (i < utf8.length) {
              if ((utf8[i] & 0x80) == 0) i += 1;
              else if ((utf8[i] & 0xE0) == 0xC0) i += 2;
              else if ((utf8[i] & 0xF0) == 0xE0) i += 3;
              else { i += 4;}
            }
            return (i > b );
    	}else {
    		return true;
    	}
        
    }
	
	public static String getValueCell(XSSFCell cell,boolean isDate) {
		
		String result = "";
		try {
			if (cell != null) {
				CellType cellType = cell.getCellType();
			    switch (cellType) {
			        case STRING:
			        	result = cell.getStringCellValue();
			            break;
			        case NUMERIC:
			        	if(isDate == true) {
			        		Date date = cell.getDateCellValue();
			        		result = (new SimpleDateFormat("yyyyMMdd")).format(date);
			        	}else {
				        	cell.setCellType(CellType.NUMERIC);
//				        	result = cell.getStringCellValue();
				        	 Double value = cell.getNumericCellValue();
				        	//####.0の場合は小数点以下を省く
				        	if(value == value.intValue()) {
				        		result = String.valueOf(value.intValue());
				        	} else {
				        		result = String.valueOf(cell.getNumericCellValue());
				        	}
			        	}
			            break;
			        case BOOLEAN:
			        	result = (cell.getBooleanCellValue()+"").toUpperCase();
			        	break;
			        case ERROR:
			        case BLANK:
			        case FORMULA:
			        case _NONE:
			        	result = "";
			            break;
			    }
			}
		}catch(Exception e) {
			result = "Error";
		}
		return result;
	}
	

	public static  Date parseDate(String value) {
		try {
			Date date = null;
			String patternString = "[0-9]{13,13}";
			String patternString2 = "^((?:19|20)\\d\\d)[/](0[1-9]|1[012])[/](0[1-9]|[12][0-9]|3[01])";
			String patternString3 = "^((?:19|20)\\d\\d)[/](0[1-9]|1[012])[/](0[1-9]|[12][0-9]|3[01])( )(0[0-9]|1[0-9]|2[1-4])(:)([0-5][0-9])";
			Pattern pattern = Pattern.compile(patternString, Pattern.CASE_INSENSITIVE);
			Pattern pattern2 = Pattern.compile(patternString2, Pattern.CASE_INSENSITIVE);
			Pattern pattern3 = Pattern.compile(patternString3, Pattern.CASE_INSENSITIVE);
			Matcher matcher = pattern.matcher(value);
			Matcher matcher2 = pattern2.matcher(value);
			Matcher matcher3 = pattern3.matcher(value);
			if (value.length() == 13 && matcher.matches()) {
				date = new Date(Long.parseLong(value));
			} else if (matcher2.matches() || matcher3.matches()) {
				date = new Date(value);
			}
			return date;
		} catch (Exception e) {
			return null;
		}

	}
    
	public static  Date parseDate(Long value) {
    	try {
    		Date date = new Date(value);
    		return date;
    	}catch (Exception e) {
    		return null;
    	}
    	
    }
    
    private Double round(Double d, int precise) {
	    BigDecimal bigDecimal = new BigDecimal(d);
	    bigDecimal = bigDecimal.setScale(precise, RoundingMode.HALF_UP);
	    return bigDecimal.doubleValue();
	}

}
