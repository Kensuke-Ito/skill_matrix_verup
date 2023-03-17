package jp.co.muratec.mapper.importExcel;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface InsertPartnerEmployeeMapper {
	public void insertPartnerEmployee(
			@Param("employeeName") String employeeName,
			@Param("busyoNoA") Long busyoNoA,
			@Param("busyoNoB") Long busyoNoB,
			@Param("userId") String userId,
			@Param("programId") String programId
		);
		
		public void updatePartnerEmployee(	
			@Param("employeeName") String employeeName,
			@Param("busyoNoA") Long busyoNoA,
			@Param("busyoNoB") Long busyoNoB,
			@Param("userId") String userId,
			@Param("programId") String programId,
			@Param("employeeCode") String employeeCode
		);
		
		public void deletePartnerEmployee(
			@Param("employeeCode") String employeeCode
		);
		public String checkNullEmployee(@Param("employeeCode") String employeeCode);
}
