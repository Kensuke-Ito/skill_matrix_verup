package jp.co.muratec.mapper.skillEdit;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.skillEdit.APIParam.RequestTypeEnum;
import jp.co.muratec.domain.skillEdit.APIParam.SkillStatusDomain;
import jp.co.muratec.domain.skillEdit.APIResult.ModelsDomain;
import jp.co.muratec.domain.skillEdit.APIResult.SkillEditDataDomain;
import jp.co.muratec.domain.skillEdit.APIResult.StatusDomain;

//個人スキル入力画面　データ
@Mapper
public interface SkillEditDataMapper {

	//ステータス
	public List<StatusDomain> getStatus(
		@Param("targetUserId") String targetUserId,
		@Param("year") int year,
		@Param("LCCD") int LCCD, 
		@Param("CLSCD") int CLSCD, 
		@Param("MDLCD") int MDLCD,
		@Param("lang") String lang
	);

	//左ペイン　LC～機種ツリー
	public List<ModelsDomain> getModels(
		@Param("targetUserId") String targetUserId,
		@Param("year") int year,
		@Param("lang") String lang
	);
	
	//個人スキル入力データ
	public List<SkillEditDataDomain> getSkillEditData(
		@Param("targetUserId") String targetUserId,
		@Param("year") int year,
		@Param("LCCD") int LCCD, 
		@Param("CLSCD") int CLSCD, 
		@Param("MDLCD") int MDLCD,
		@Param("lang") String lang
	);
	//
	//更新(被評価者用)
	public void updateMyselfEditData(
		@Param("skillDataList") List<SkillStatusDomain> skillDataList,
		@Param("targetUserId") String targetUserId,
		@Param("year") int year,
		@Param("userId") String userId,
		@Param("programId") String programId
	);
	//
	//更新(評価者用)
	public void updateEvalEditData(
		@Param("skillDataList") List<SkillStatusDomain> skillDataList,
		@Param("targetUserId") String targetUserId,
		@Param("year") int year,
		@Param("reqType") RequestTypeEnum reqType,
		@Param("userId") String userId,
		@Param("programId") String programId
	);
	
	//申請・評価ステータス更新
	public void updateForRequest(
		@Param("evaluator") String evaluator,
		@Param("userId") String userId,
		@Param("programId") String programId,
		@Param("syain") String syain,
		@Param("year") int year,
		@Param("LCCD") int LCCD,
		@Param("CLSCD") int CLSCD,
		@Param("MDLCD") int MDLCD
	);
	
	//評価者変更・評価ステータス更新
	public void updateForEvaluatorChange(
		@Param("evaluator") String evaluator,
		@Param("userId") String userId,
		@Param("programId") String programId,
		@Param("syain") String syain,
		@Param("year") int year,
		@Param("LCCD") int LCCD,
		@Param("CLSCD") int CLSCD,
		@Param("MDLCD") int MDLCD
	);
	
	//返却・評価ステータス更新
	public void updateForRetruct(
		@Param("userId") String userId,
		@Param("programId") String programId,
		@Param("syain") String syain,
		@Param("year") int year,
		@Param("LCCD") int LCCD,
		@Param("CLSCD") int CLSCD,
		@Param("MDLCD") int MDLCD
	);
	
	//承認・ファンクション外更新
	public void updateForApprove(
		@Param("userId") String userId,
		@Param("programId") String programId,
		@Param("syain") String syain,
		@Param("year") int year,
		@Param("LCCD") int LCCD,
		@Param("CLSCD") int CLSCD,
		@Param("MDLCD") int MDLCD
	);
	
	//メール送信(評価者宛)
	public void mailSendAboutEvaluate(
		@Param("targetUserId") String targetUserId,
		@Param("evaluatorUserId") String evaluatorUserId,
		@Param("year") int year,
		@Param("LCCD") int LCCD,
		@Param("CLSCD") int CLSCD,
		@Param("MDLCD") int MDLCD,
		@Param("lang") String lang,
		@Param("userId") String userId,
		@Param("programId") String programId
	);
	//メール送信(被評価者宛)
	public void mailSendAboutRetract(
		@Param("targetUserId") String targetUserId,
		@Param("evaluatorUserId") String evaluatorUserId,
		@Param("year") int year,
		@Param("LCCD") int LCCD,
		@Param("CLSCD") int CLSCD,
		@Param("MDLCD") int MDLCD,
		@Param("lang") String lang,
		@Param("userId") String userId,
		@Param("programId") String programId
	);
}
