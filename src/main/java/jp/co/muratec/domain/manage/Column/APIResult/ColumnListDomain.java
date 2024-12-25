package jp.co.muratec.domain.manage.Column.APIResult;

import java.util.List;

import jp.co.muratec.domain.manage.Column.LcKikaiDomain;
import lombok.Data;

@Data
public class ColumnListDomain {
	String columnName;
	int odr;
	String updateDate;
	String updateUser;
	String columnCode;
	String nameJa;
	String nameEn;
	String nameZh;
	String nameZw;
	List<LcKikaiDomain> lcList;
	String businessNo;
}
