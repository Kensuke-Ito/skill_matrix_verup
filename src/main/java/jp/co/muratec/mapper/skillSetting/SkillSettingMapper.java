package jp.co.muratec.mapper.skillSetting;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.skillEval.DBRecord.CsgvLvDomain;
import jp.co.muratec.domain.skillEval.DBRecord.CsgvScoreDomain;
import jp.co.muratec.domain.skillSetting.SkillSettingDomain;
import jp.co.muratec.domain.options.APIResult.OptionsListDomain;

@Mapper
public interface SkillSettingMapper {

	List<SkillSettingDomain> getSkillSettings(
			@Param("_departmentId") String departId, 
			@Param("_officeId") String officeId,
			@Param("_busyoId") String busyoId,
			@Param("lang") String lang
		);
	
	SkillSettingDomain getBusyos();

	void updateSkillSettings(
			@Param("_list") List<SkillSettingDomain> list,
			@Param("_programId") String prgId
		);
	
	 Long getNextYear(@Param("_busyoNo")Long busuyoNo);
	 
	 void nextYearSchedule(@Param("_busyoNo")Long busyo, @Param("_nextYear")Long year, @Param("_programId") String prgId);
}
