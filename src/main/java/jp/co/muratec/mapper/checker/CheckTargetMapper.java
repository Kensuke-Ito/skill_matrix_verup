package jp.co.muratec.mapper.checker;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.checker.CheckTarget.APIResult.CheckTargetResultDomain;

@Mapper
public interface CheckTargetMapper {

	/**
	 * @param targetAchieved 完了：1 未完了：0 未指定：-1
	 */
	List<CheckTargetResultDomain> Search(
		@Param("lang") String lang,
		@Param("classCode") Integer classCode,
		@Param("modelCode") Integer modelCode,
		@Param("employeeCode") String employeeCode,
		@Param("employeeName") String employeeName,
		@Param("evaluatorCode") String evaluatorCode,
		@Param("evaluatorName") String evaluatorName,
		@Param("busyoNo") Integer busyoNo,
		@Param("departmentCode") String departmentCode,
		@Param("officeId") String officeId,
		@Param("targetAchieved") int targetAchieved,
		@Param("lcCode") String lcCode
	);
	
}
