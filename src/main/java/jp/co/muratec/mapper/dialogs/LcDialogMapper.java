package jp.co.muratec.mapper.dialogs;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.dialogs.lc.LcDomain;
import jp.co.muratec.domain.manage.Column.LcKikaiDomain;
@Mapper
public interface LcDialogMapper {

	public List<LcDomain> getLCs(
		@Param("lcCon") String lcCon
	);

	public List<LcKikaiDomain> lcSettingList();
	
	public List<LcKikaiDomain> getLCs2(
			@Param("lcCon") String lcCon
	);
}
