package jp.co.muratec.mapper.options;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.options.APIResult.OptionsListDomain;

//被評価者検索画面用プルダウンメニュー
@Mapper
public interface StatusOptionsMapper {

	//ステータス
	public List<OptionsListDomain> getStatus(
		@Param("lang") String lang
	);
	
}
