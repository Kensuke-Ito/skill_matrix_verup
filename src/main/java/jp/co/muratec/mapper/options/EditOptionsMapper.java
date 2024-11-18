package jp.co.muratec.mapper.options;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.options.APIResult.OptionsListDomain;

//個人スキル入力画面用プルダウンメニュー
@Mapper
public interface EditOptionsMapper {

	//評価者
	public List<OptionsListDomain> getEval(
		@Param("userId") String userId,
		@Param("lang") String lang
	);
	
	//期(年度)
	public List<Integer> getYear(
		@Param("userId") String userId
	);

}
