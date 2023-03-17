package jp.co.muratec.domain.importExcel;

import java.util.Date;

import lombok.Data;

@Data
public class HeaderExcelDomain {

	private int sklCd; 
	private int lc; 	
	private int cls;	
	private int model;	
	private int work;	
	private int parts;
	private int skillNameJA;
	private int skillDetailJA;	
	
	private int skillNameEN;	
	private int skillDetailEN;	
	
	private int skillNameZH;	
	private int skillDetailZH;	
	
	private int skillNameZW;	
	private int skillDetailZW;
	
	private int dayEnable;	
	private int odr;
	
	private int manual;
	private int flag;
	private int actFlg;
	
	private int titleRow;

	public HeaderExcelDomain() {
		 sklCd = -1;
		 lc = -1;
		 cls = -1; 
		 model = -1;
		 work = -1;
		 parts= -1;
		 skillNameJA = -1;
		 skillDetailJA = -1;
		 
		 skillNameEN = -1;
		 skillDetailEN = -1;
		 
		 skillNameZH = -1;
		 skillDetailZH = -1;
		 
		 skillNameZW = -1;
		 skillDetailZW = -1;
		 
		 dayEnable = -1;
		 odr = -1;
		
		 manual = -1;
		 flag = -1;
		 actFlg = -1;

		 titleRow = -1;
	}

}
