package jp.co.muratec.mapper.skillEdit;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.skillEdit.APIParam.RequestTypeEnum;
import jp.co.muratec.domain.skillEdit.APIParam.SkillStatusDomain;
import jp.co.muratec.domain.skillEdit.APIResult.ModelsDomain;
import jp.co.muratec.domain.skillEdit.APIResult.SkillEditDataDomain;
import jp.co.muratec.domain.skillEdit.APIResult.StatusDomain;

//蛟倶ｺｺ繧ｹ繧ｭ繝ｫ蜈･蜉帷判髱｢縲�繝�繝ｼ繧ｿ
@Mapper
public interface SkillEditDataMapper {

	//繧ｹ繝�繝ｼ繧ｿ繧ｹ
	public List<StatusDomain> getStatus(
		@Param("targetUserId") String targetUserId,
		@Param("year") int year,
		@Param("LCCD") int LCCD, 
		@Param("CLSCD") int CLSCD, 
		@Param("MDLCD") int MDLCD,
		@Param("lang") String lang
	);

	//蟾ｦ繝壹う繝ｳ縲�LC�ｽ樊ｩ溽ｨｮ繝�繝ｪ繝ｼ
	public List<ModelsDomain> getModels(
		@Param("targetUserId") String targetUserId,
		@Param("year") int year,
		@Param("lang") String lang
	);
	
	//蛟倶ｺｺ繧ｹ繧ｭ繝ｫ蜈･蜉帙ョ繝ｼ繧ｿ
	public List<SkillEditDataDomain> getSkillEditData(
		@Param("targetUserId") String targetUserId,
		@Param("year") int year,
		@Param("LCCD") int LCCD, 
		@Param("CLSCD") int CLSCD, 
		@Param("MDLCD") int MDLCD,
		@Param("lang") String lang
	);
	//
	//譖ｴ譁ｰ(陲ｫ隧穂ｾ｡閠�逕ｨ)
	public void updateMyselfEditData(
		@Param("skillDataList") List<SkillStatusDomain> skillDataList,
		@Param("targetUserId") String targetUserId,
		@Param("year") int year,
		@Param("userId") String userId,
		@Param("programId") String programId
	);
	//
	//譖ｴ譁ｰ(隧穂ｾ｡閠�逕ｨ)
	public void updateEvalEditData(
		@Param("skillDataList") List<SkillStatusDomain> skillDataList,
		@Param("targetUserId") String targetUserId,
		@Param("year") int year,
		@Param("reqType") RequestTypeEnum reqType,
		@Param("userId") String userId,
		@Param("programId") String programId
	);
	
	//逕ｳ隲九�ｻ隧穂ｾ｡繧ｹ繝�繝ｼ繧ｿ繧ｹ譖ｴ譁ｰ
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
	
	//隧穂ｾ｡閠�螟画峩繝ｻ隧穂ｾ｡繧ｹ繝�繝ｼ繧ｿ繧ｹ譖ｴ譁ｰ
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
	
	//霑泌唆繝ｻ隧穂ｾ｡繧ｹ繝�繝ｼ繧ｿ繧ｹ譖ｴ譁ｰ
	public void updateForRetruct(
		@Param("userId") String userId,
		@Param("programId") String programId,
		@Param("syain") String syain,
		@Param("year") int year,
		@Param("LCCD") int LCCD,
		@Param("CLSCD") int CLSCD,
		@Param("MDLCD") int MDLCD
	);
	
	//謇ｿ隱阪�ｻ繝輔ぃ繝ｳ繧ｯ繧ｷ繝ｧ繝ｳ螟匁峩譁ｰ
	public void updateForApprove(
		@Param("userId") String userId,
		@Param("programId") String programId,
		@Param("syain") String syain,
		@Param("year") int year,
		@Param("LCCD") int LCCD,
		@Param("CLSCD") int CLSCD,
		@Param("MDLCD") int MDLCD
	);
	
	//繝｡繝ｼ繝ｫ騾∽ｿ｡(隧穂ｾ｡閠�螳�)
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
	//繝｡繝ｼ繝ｫ騾∽ｿ｡(陲ｫ隧穂ｾ｡閠�螳�)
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
