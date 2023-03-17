package jp.co.muratec.mapper.manage;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.manage.PartnerEmployee.APIResult.PartnerEmployeeListDomain;

@Mapper
public interface PartnerEmployeeMapper {

	public List<PartnerEmployeeListDomain> getPartnerEmployeeList(
		@Param("lang") String lang ,
		@Param("employeeCode") String employeeCode,
		@Param("employeeName") String employeeName,
		@Param("busyoNo") Integer busyoNo
	);
	
	public void insertPartnerEmployee(
		@Param("employeeName") String employeeName,
		@Param("busyoNoA") int busyoNoA,
		@Param("busyoNoB") Integer busyoNoB,
		@Param("userId") String userId,
		@Param("programId") String programId
	);
	
	public void updatePartnerEmployee(
		@Param("nowEmployeeCode") String nowEmployeeCode,		
		@Param("employeeName") String employeeName,
		@Param("busyoNoA") int busyoNoA,
		@Param("busyoNoB") Integer busyoNoB,
		@Param("userId") String userId,
		@Param("programId") String programId,
		@Param("employeeCode") String employeeCode
	);
	
	public void deletePartnerEmployee(
		@Param("employeeCode") String employeeCode
	);
	
}
