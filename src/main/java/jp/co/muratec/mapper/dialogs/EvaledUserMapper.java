package jp.co.muratec.mapper.dialogs;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.dialogs.EvaledUser.APIResult.EvaledUserResultDomain;

@Mapper
public interface EvaledUserMapper {

	public List<EvaledUserResultDomain> search(
		@Param("lang") String lang,
		@Param("departmentCode") String departmentCode,
		@Param("officeId") String officeId,
		@Param("busyoNo") Integer busyoNo,
		@Param("modelCode") Integer modelCode,
		@Param("employeeCode") String employeeCode,
		@Param("employeeName") String employeeName,
		@Param("evalUsrid") String evalUsrid,
		@Param("statusCode") Integer statusCode
	);
	
}
