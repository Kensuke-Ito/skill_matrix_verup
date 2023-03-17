package jp.co.muratec.mapper.checker;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.checker.CheckSkillLv.DBRecord.CheckSkillLvRawDomain;

@Mapper
public interface CheckSkillLvMapper {

	Integer GetNowYear();
	
	List<CheckSkillLvRawDomain> Search(
		@Param("lang") String lang,
		@Param("classCode") Integer classCode,
		@Param("modelCode") Integer modelCode,
		@Param("employeeCode") String employeeCode,
		@Param("employeeName") String employeeName,
		@Param("busyoNo") Integer busyoNo,
		@Param("departmentCode") String departmentCode,
		@Param("officeId") String officeId,
		@Param("lcCode") Integer lcCode,
		@Param("year") String year
		
	);
	
}
