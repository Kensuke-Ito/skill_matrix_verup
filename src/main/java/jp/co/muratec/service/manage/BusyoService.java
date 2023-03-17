package jp.co.muratec.service.manage;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.Util.domain.programIdEnum;
import jp.co.muratec.domain.manage.Busyo.APIParam.DeleteBusyoParamDomain;
import jp.co.muratec.domain.manage.Busyo.APIParam.InsertBusyoParamDomain;
import jp.co.muratec.domain.manage.Busyo.APIParam.UpdateBusyoParamDomain;
import jp.co.muratec.domain.manage.Busyo.APIResult.BusyoDetailDomain;
import jp.co.muratec.domain.manage.Busyo.APIResult.BusyoListDomain;
import jp.co.muratec.mapper.manage.BusyoMapper;

@Service
@Transactional(readOnly = true)
public class BusyoService extends BaseManageService {
	
	@Autowired
	private BusyoMapper busyoMapper;
	
	private String getProgramId(){
		return programIdEnum.CSG_MNG.name();
	}
	
	
	public List<BusyoListDomain> getBusyoList(
		String lang,
		String departmentCode,
		String officeId,
		String busyoId
	){
		return busyoMapper.getBusyoList(
			lang, 
			departmentCode, 
			officeId,
			busyoId
		);
	}
	
	public BusyoDetailDomain getBusyoDetail(
		int busyoNo
	) {
		return busyoMapper.getBusyoDetail(busyoNo);
	}

	public void insertBusyo(InsertBusyoParamDomain param) {
		busyoMapper.insertBusyo(
			param.getDepartmentCode(), 
			param.getOfficeId(), 
			param.getOdr() == null
				? 0
				: param.getOdr().intValue(), 
			param.getNameJa(), 
			param.getNameEn(), 
			param.getNameZh(), 
			param.getNameZw(), 
			US.getUserId(), 
			getProgramId()
		);
	}

	public void updateBusyo(UpdateBusyoParamDomain param) {
		busyoMapper.updateBusyo(
			param.getDepartmentCode(), 
			param.getOfficeId(), 
			param.getOdr() == null
				? 0
				: param.getOdr().intValue(), 
			param.getNameJa(), 
			param.getNameEn(), 
			param.getNameZh(), 
			param.getNameZw(), 
			US.getUserId(), 
			getProgramId(), 
			param.getBusyoNo()
		);
	}

	public void deleteBusyo(DeleteBusyoParamDomain param) {
		busyoMapper.deleteBusyo(
			US.getUserId(), 
			getProgramId(), 
			param.getBusyoNo()
		);
	}
	
}
