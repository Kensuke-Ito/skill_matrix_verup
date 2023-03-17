package jp.co.muratec.mapper.options;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.options.APIResult.OptionsListDomain;

//LC～部位プルダウンメニュー
@Mapper
public interface SkillOptionsMapper {

	//LC
	public List<OptionsListDomain> getLC(
		@Param("lang") String lang
	);
	
	//分類
	public List<OptionsListDomain> getClass(
		@Param("lang") String lang
	);

	//機種
	public List<OptionsListDomain> getModel(
		@Param("lang") String lang
	);

	//作業
	public List<OptionsListDomain> getWork(
		@Param("lang") String lang
	);

	//部位
	public List<OptionsListDomain> getParts(
		@Param("lang") String lang
	);
	
	public List<OptionsListDomain> getYears(
			
	);
}
