package jp.co.muratec.mapper.importExcel;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface ImportBusyoMapper {
	
	public void insertBusyo(
			@Param("departmentCode") String departmentCode,
			@Param("officeId") String officeId,
			@Param("odr") int odr,
			@Param("nameJa") String nameJa,
			@Param("nameEn") String nameEn,
			@Param("nameZh") String nameZh,
			@Param("nameZw") String nameZw,
			@Param("userId") String userId,
			@Param("programId") String programId 
		);
		
		public void updateBusyo(
			@Param("departmentCode") String departmentCode,
			@Param("officeId") String officeId,
			@Param("odr") Integer odr,
			@Param("nameJa") String nameJa,
			@Param("nameEn") String nameEn,
			@Param("nameZh") String nameZh,
			@Param("nameZw") String nameZw,
			@Param("userId") String userId,
			@Param("programId") String programId,
			@Param("busyoNo") Long busyoNo
		);
		
		public void deleteBusyo(
			@Param("userId") String userId,
			@Param("programId") String programId,
			@Param("busyoNo") Long busyoNo
		);
		public Integer getDELFLG(@Param("busyoNo") Long busyoNo);
}
