package jp.co.muratec.mapper.manage;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.manage.Column.LcKikaiDomain;
import jp.co.muratec.domain.manage.Column.APIResult.ColumnDetailDomain;
import jp.co.muratec.domain.manage.Column.APIResult.ColumnListDomain;

@Mapper
public interface ColumnMapper {

	public List<ColumnListDomain> getDepartmentList(@Param("lang") String lang);
	
	public ColumnDetailDomain getDepartmentDetail(@Param("columnCode") String columnCode);
	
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
	
	public List<ColumnListDomain> getLCList(@Param("lang") String lang);
	
	public ColumnDetailDomain getLCDetail(@Param("columnCode") String columnCode);
	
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
	
	public List<ColumnListDomain> getClassList(@Param("lang") String lang);
	
	public ColumnDetailDomain getClassDetail(@Param("columnCode") String columnCode);
	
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
	
	public List<ColumnListDomain> getModelList(@Param("lang") String lang);
	
	public ColumnDetailDomain getModelDetail(@Param("columnCode") String columnCode);
	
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
	
	public List<ColumnListDomain> getWorkList(@Param("lang") String lang);
	
	public ColumnDetailDomain getWorkDetail(@Param("columnCode") String columnCode);
	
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

	public List<ColumnListDomain> getPartsList(@Param("lang") String lang);

	public ColumnDetailDomain getPartsDetail(@Param("columnCode") String columnCode);
	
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
	
	List<LcKikaiDomain> selectLCkikai(@Param("lang") String lang, @Param("columnId") String columnId);
	
	void delCSGM25(@Param("columnId") String columnId);
	
	void registCSGM25(@Param("_list") List<LcKikaiDomain> lcList, @Param("_prgUpd") String prgId);
	
	Long getCSGM14_SEQNO();

	public List<ColumnListDomain> getCsBusinessOfiiceList(@Param("lang") String lang);

	public ColumnDetailDomain getCsBusinessOfiiceDetail(@Param("columnCode") String columnCode);

	public void insertBusinessOfiice(
		@Param("businessNo") String businessNo,
		@Param("odr") int odr,
		@Param("nameJa") String nameJa,
		@Param("nameEn") String nameEn,
		@Param("nameZh") String nameZh,
		@Param("nameZw") String nameZw,
		@Param("userId") String userId,
		@Param("programId") String programId
	);

    public int getDataByBusinessNo(@Param("businessNo") String businessNo);

	public int checkBusinessNoChanged(@Param("columnCode") String columnCode, @Param("businessNo") String businessNo);

	public void updateBusinessOfiice(
		@Param("odr") int odr,
		@Param("nameJa") String nameJa,
		@Param("nameEn") String nameEn,
		@Param("nameZh") String nameZh,
		@Param("nameZw") String nameZw,
		@Param("userId") String userId,
		@Param("programId") String programId,
		@Param("columnCode") String columnCode
	);

	public void deleteBusinessOfiice(
		@Param("userId") String userId,
		@Param("programId") String programId,
		@Param("columnCode") String columnCode
	);

}
