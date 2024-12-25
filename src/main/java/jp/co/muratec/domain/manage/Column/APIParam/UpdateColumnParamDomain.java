package jp.co.muratec.domain.manage.Column.APIParam;

import java.util.List;

import jp.co.muratec.domain.manage.Column.LcKikaiDomain;
import lombok.Data;

@Data
public class UpdateColumnParamDomain {
	Integer odr;
	String nameJa;
	String nameEn;
	String nameZh;
	String nameZw;
	String columnCode;
	List<LcKikaiDomain> lcList;
	String businessNo;
}
