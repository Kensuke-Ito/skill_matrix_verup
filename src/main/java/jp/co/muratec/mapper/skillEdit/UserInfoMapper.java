package jp.co.muratec.mapper.skillEdit;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.skillEdit.APIResult.UserInfoDomain;

//個人スキル入力画面　表示ユーザ情報
@Mapper
public interface UserInfoMapper {

	//社員
	public List<UserInfoDomain> getSyainInfo(
		@Param("targetUserId") String targetUserId,
		@Param("year") int year,
		@Param("lang") String lang
	);
	
	//協力会社社員
	public List<UserInfoDomain> getPartnerInfo(
		@Param("targetUserId") String targetUserId,
		@Param("year") int year,
		@Param("lang") String lang
	);
}
