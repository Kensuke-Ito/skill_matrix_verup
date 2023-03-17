package jp.co.muratec.mapper.manage;

import java.util.List;

import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.manage.Busyo.APIResult.BusyoDetailDomain;
import jp.co.muratec.domain.manage.Busyo.APIResult.BusyoListDomain;

public interface BusyoMapper {

	public List<BusyoListDomain> getBusyoList(
		@Param("lang") String lang,
		@Param("departmentCode") String departmentCode,
		@Param("officeId") String officeId,
		@Param("busyoId") String busyoId
	);
	
	public BusyoDetailDomain getBusyoDetail(
		@Param("busyoNo") int busyoNo
	);
	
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
		@Param("odr") int odr,
		@Param("nameJa") String nameJa,
		@Param("nameEn") String nameEn,
		@Param("nameZh") String nameZh,
		@Param("nameZw") String nameZw,
		@Param("userId") String userId,
		@Param("programId") String programId,
		@Param("busyoNo") int busyoNo
	);
	
	public void deleteBusyo(
		@Param("userId") String userId,
		@Param("programId") String programId,
		@Param("busyoNo") int busyoNo
	);
	
}
