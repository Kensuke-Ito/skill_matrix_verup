package jp.co.muratec.mapper.importExcel;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface ImportInsiderEmployeeMapper {

	public void insertInsiderEmployee(
			@Param("employeeCode") String employeeCode,
			@Param("busyoNoA") Long busyoNoA,
			@Param("busyoNoB") Long busyoNoB,
			@Param("userId") String userId,
			@Param("programId") String programId
		);
		
		public int updateInsiderEmployee(
			@Param("employeeSeqno") int employeeSeqno,

			@Param("employeeCode") String employeeCode,
			@Param("busyoNoA") Long busyoNoA,
			@Param("busyoNoB") Long busyoNoB,
			@Param("userId") String userId,
			@Param("programId") String programId
		);
		
		public void deleteInsiderEmployee(
			@Param("employeeSeqno") int employeeSeqno
		);
		
		public Integer checkNullEmployee(@Param("employeeSeqno") Integer employeeSeqno);
}
