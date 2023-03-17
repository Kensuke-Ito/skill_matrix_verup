package jp.co.muratec.domain.importExcel;

import java.util.Date;

import lombok.Data;

@Data
public class InsertImportDomain {

	private Long sklCd;
	private Long lc; 
	private Long cls;	
	private Long model;	
	private Long work;	
	private Long parts; 
	private String skillNameJA; 
	private String skillDetailJA;	
	
	private String skillNameEN;	
	private String skillDetailEN;	
	
	private String skillNameZH;	
	private String skillDetailZH;	
	
	private String skillNameZW;	
	private String skillDetailZW;
	
	private String dayEnable;	
	private Integer odr;
	private Integer requiredFlag;
	private int actionFlag;
	private Boolean regisFlag = true;
	
}
