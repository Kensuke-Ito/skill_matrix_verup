package jp.co.muratec.mapper.manage;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.manage.InsiderEmployee.APIResult.InsiderEmployeeListDomain;

@Mapper
public interface InsiderEmployeeMapper {
	
	public List<InsiderEmployeeListDomain> getInsiderEmployeeList(
		@Param("lang") String lang,
		@Param("employeeCode") String employeeCode,
		@Param("employeeName") String employeeName,
		@Param("departmentCode") String departmentCode,
		@Param("officeId") String officeId,
		@Param("categoryNo2") Integer categoryNo2,
		@Param("categoryNo3") Integer categoryNo3
	);

	public void insertInsiderEmployee(
		@Param("employeeCode") String employeeCode,
		@Param("busyoNoA") int busyoNoA,
		@Param("busyoNoB") Integer busyoNoB,
		@Param("userId") String userId,
		@Param("programId") String programId
	);
	
	public int updateInsiderEmployee(
		@Param("employeeSeqno") int employeeSeqno,

		@Param("employeeCode") String employeeCode,
		@Param("busyoNoA") int busyoNoA,
		@Param("busyoNoB") Integer busyoNoB,
		@Param("userId") String userId,
		@Param("programId") String programId
	);
	
	public void deleteInsiderEmployee(
			@Param("employeeSeqno") int employeeSeqno
	);
	
}
