package jp.co.muratec.domain.importExcel;

import java.util.List;

import jp.co.muratec.domain.manage.Column.LcKikaiDomain;
import lombok.Data;

@Data
public class InsertColumnParamDomain {
	private int odr;
	private String nameJa;
	private String nameEn;
	private String nameZh;
	private String nameZw;	
	private String columnCode;
	private String columnName;
	private int actionFlag;
	private Boolean flagError = false;
	private Boolean flagLCError = false;
	List<LcKikaiDomain> lcList;
	String lcName;
	String businessNo;
}
