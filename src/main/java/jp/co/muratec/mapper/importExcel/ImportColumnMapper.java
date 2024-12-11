package jp.co.muratec.mapper.importExcel;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface ImportColumnMapper {
	public void insertDepartment(
			@Param("odr") int odr,
			@Param("nameJa") String nameJa,
			@Param("nameEn") String nameEn,
			@Param("nameZh") String nameZh,
			@Param("nameZw") String nameZw,
			@Param("userId") String userId,
			@Param("programId") String programId
		);
		public void updateDepartment(
			@Param("odr") int odr,
			@Param("nameJa") String nameJa,
			@Param("nameEn") String nameEn,
			@Param("nameZh") String nameZh,
			@Param("nameZw") String nameZw,
			@Param("userId") String userId,
			@Param("programId") String programId,
			@Param("columnCode") String columnCode
		);
		public void deleteDepartment(
			@Param("userId") String userId,
			@Param("programId") String programId,
			@Param("columnCode") String columnCode
		);
		public Integer getDELFLGDepartment(@Param("columnCode") String columnCode);
		
		//lc
		public void insertLC(
			@Param("odr") int odr,
			@Param("nameJa") String nameJa,
			@Param("nameEn") String nameEn,
			@Param("nameZh") String nameZh,
			@Param("nameZw") String nameZw,
			@Param("userId") String userId,
			@Param("programId") String programId
			);
		public void updateLC(
			@Param("odr") int odr,
			@Param("nameJa") String nameJa,
			@Param("nameEn") String nameEn,
			@Param("nameZh") String nameZh,
			@Param("nameZw") String nameZw,
			@Param("userId") String userId,
			@Param("programId") String programId,
			@Param("columnCode") String columnCode
			);
		public void deleteLC(
			@Param("userId") String userId,
			@Param("programId") String programId,
			@Param("columnCode") String columnCode
			);
		public Integer getDELFLGLC(@Param("columnCode") String columnCode);
		
		// class
		public void insertClass(
			@Param("odr") int odr,
			@Param("nameJa") String nameJa,
			@Param("nameEn") String nameEn,
			@Param("nameZh") String nameZh,
			@Param("nameZw") String nameZw,
			@Param("userId") String userId,
			@Param("programId") String programId
				);
		public void updateClass(
			@Param("odr") int odr,
			@Param("nameJa") String nameJa,
			@Param("nameEn") String nameEn,
			@Param("nameZh") String nameZh,
			@Param("nameZw") String nameZw,
			@Param("userId") String userId,
			@Param("programId") String programId,
			@Param("columnCode") String columnCode
				);
		public void deleteClass(
			@Param("userId") String userId,
			@Param("programId") String programId,
			@Param("columnCode") String columnCode
				);	
		public Integer getDELFLGClass(@Param("columnCode") String columnCode);
		//model
		public void insertModel(
			@Param("odr") int odr,
			@Param("nameJa") String nameJa,
			@Param("nameEn") String nameEn,
			@Param("nameZh") String nameZh,
			@Param("nameZw") String nameZw,
			@Param("userId") String userId,
			@Param("programId") String programId,
			@Param("seq") Long seq
			);
		
		public void updateModel(
			@Param("odr") int odr,
			@Param("nameJa") String nameJa,
			@Param("nameEn") String nameEn,
			@Param("nameZh") String nameZh,
			@Param("nameZw") String nameZw,
			@Param("userId") String userId,
			@Param("programId") String programId,
			@Param("columnCode") String columnCode
			);
		public void deleteModel(
			@Param("userId") String userId,
			@Param("programId") String programId,
			@Param("columnCode") String columnCode
			);
		public Integer getDELFLGModel(@Param("columnCode") String columnCode);
			//work
		public void insertWork(
			@Param("odr") int odr,
			@Param("nameJa") String nameJa,
			@Param("nameEn") String nameEn,
			@Param("nameZh") String nameZh,
			@Param("nameZw") String nameZw,
			@Param("userId") String userId,
			@Param("programId") String programId
				);
		public void updateWork(
			@Param("odr") int odr,
			@Param("nameJa") String nameJa,
			@Param("nameEn") String nameEn,
			@Param("nameZh") String nameZh,
			@Param("nameZw") String nameZw,
			@Param("userId") String userId,
			@Param("programId") String programId,
			@Param("columnCode") String columnCode
				);
		public void deleteWork(
			@Param("userId") String userId,
			@Param("programId") String programId,
			@Param("columnCode") String columnCode
				);
		public Integer getDELFLGWork(@Param("columnCode") String columnCode);		
				
		//parts
		public void insertParts(
			@Param("odr") int odr,
			@Param("nameJa") String nameJa,
			@Param("nameEn") String nameEn,
			@Param("nameZh") String nameZh,
			@Param("nameZw") String nameZw,
			@Param("userId") String userId,
			@Param("programId") String programId
				);
		public void updateParts(
			@Param("odr") int odr,
			@Param("nameJa") String nameJa,
			@Param("nameEn") String nameEn,
			@Param("nameZh") String nameZh,
			@Param("nameZw") String nameZw,
			@Param("userId") String userId,
			@Param("programId") String programId,
			@Param("columnCode") String columnCode
			);
		public void deleteParts(
			@Param("userId") String userId,
			@Param("programId") String programId,
			@Param("columnCode") String columnCode
			);
		public Integer getDELFLGParts(@Param("columnCode") String columnCode);

		// CSBusinessOffice
		public Integer getDELFLGCSBusinessOffice(@Param("columnCode") String columnCode);
}
