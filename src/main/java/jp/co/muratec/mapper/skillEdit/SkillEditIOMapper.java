package jp.co.muratec.mapper.skillEdit;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.skillEdit.IO.*;

//入出力用　データ
@Mapper
public interface SkillEditIOMapper {
	//個人スキル入力データ
	public List<ModelInfoDomain> getModelInfo(
		@Param("LCCD") int LCCD, 
		@Param("CLSCD") int CLSCD, 
		@Param("MDLCD") int MDLCD,
		@Param("lang") String lang
	);

	
	//個人スキル入力データ
	public List<UserInfoDomain> getUserInfo(
		@Param("targetUserId") String targetUserId, 
		@Param("lang") String lang
	);
}
