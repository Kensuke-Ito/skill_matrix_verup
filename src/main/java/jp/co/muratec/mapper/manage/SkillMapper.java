package jp.co.muratec.mapper.manage;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.manage.Skill.APIResult.SkillDetailDomain;
import jp.co.muratec.domain.manage.Skill.APIResult.SkillListDomain;

@Mapper
public interface SkillMapper {

	public Integer getNowYear();
	
	public List<SkillListDomain> getSkillList(
		@Param("lcCode") Integer lcCode, 
		@Param("classCode") Integer classCode, 
		@Param("modelCode") Integer modelCode, 
		@Param("workCode") Integer workCode,
		@Param("partsCode") Integer partsCode,
		@Param("skillRequired") Integer skillRequired,
		@Param("lang") String lang
	);
	
	public SkillDetailDomain getSkillDetail(
		@Param("skillCode") int skillCode
	);
	
	public void insertSkill(
		@Param("lcCode") int lcCode,
		@Param("classCode") int classCode,
		@Param("modelCode") int modelCode,
		@Param("workCode") int workCode,
		@Param("partsCode") int partsCode,
		@Param("name_ja") String name_ja,
		@Param("detail_ja") String detail_ja,
		@Param("name_en") String name_en,
		@Param("detail_en") String detail_en,
		@Param("name_zh") String name_zh, 
		@Param("detail_zh") String detail_zh,
		@Param("name_zw") String name_zw,
		@Param("detail_zw") String detail_zw,
		@Param("odr") int odr, 
		@Param("dayEnable") String dayEnable, //YYYYMMDD
		@Param("requiredFlg") int requiredFlg,
		@Param("userId") String userId,
		@Param("programId") String programId
	);
	
	public void updateSkill(
		@Param("skillCode") int skillCode,
		@Param("lcCode") int lcCode,
		@Param("classCode") int classCode,
		@Param("modelCode") int modelCode,
		@Param("workCode") int workCode,
		@Param("partsCode") int partsCode,
		@Param("name_ja") String name_ja,
		@Param("detail_ja") String detail_ja,
		@Param("name_en") String name_en,
		@Param("detail_en") String detail_en,
		@Param("name_zh") String name_zh,
		@Param("detail_zh") String detail_zh,
		@Param("name_zw") String name_zw,
		@Param("detail_zw") String detail_zw,
		@Param("odr") int odr,
		@Param("dayEnable") String dayEnable, //YYYYMMDD
		@Param("requiredFlg") int requiredFlg,
		@Param("userId") String userId,
		@Param("programId") String programId
	);
	
	public void deleteSkill(
		@Param("skillCode") int skillCode,
		@Param("userId") String userId,
		@Param("programId") String programId
	);
	
	public void createNextYearSkill(
		@Param("year") int year,
		@Param("userId") String userId,
		@Param("programId") String programId
	);
	
}
