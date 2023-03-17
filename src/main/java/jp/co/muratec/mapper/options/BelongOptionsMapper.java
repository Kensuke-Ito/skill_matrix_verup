package jp.co.muratec.mapper.options;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.options.APIResult.*;

//拠点～部門プルダウンメニュー
@Mapper
public interface BelongOptionsMapper {

	//拠点部署
	public List<OptionsListDomain> getBusyo(
		@Param("lang") String lang
	);
	public List<OptionsList2Domain> getBusyo2(
		@Param("lang") String lang
	);
	
	//事業所
	public List<OptionsListDomain> getJigyosyo(
		@Param("lang") String lang
	);
	public List<OptionsList2Domain> getJigyosyo2(
		@Param("lang") String lang
	);

	//部門
	public List<OptionsListDomain> getDepartment(
		@Param("lang") String lang
	);
}
