package jp.co.muratec.domain.exportAndImportSetSkill;

import lombok.Data;

@Data
public class getDetailDataExport {
	private String lcnm;
	private String clsnm;
	private String mdlnm;
	private String wrknm;
	private String ptnm;
	private String sklnm;
	private Long mdlcd;
	private String skldetail;
	private String required;
	private Long sklcd;
	private String countManual;
	private int init;
	private int tgt;
	private int rst;
	private int trng;
	private int vrTrng;
	private int beginLv;
	private int nowLv;
}
