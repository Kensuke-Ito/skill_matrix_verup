package jp.co.muratec.domain.exportAndImportSetSkill;

import lombok.Data;

@Data
public class listDataCheckImport {
	private String lcnm;
	private Long lccd;
	private String clsnm;
	private Long clscd;
	private String mdlnm;
	private Long mdlcd;
	private Integer status;
}
