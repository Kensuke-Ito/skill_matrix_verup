package jp.co.muratec.service.manage;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.Util.domain.programIdEnum;
import jp.co.muratec.domain.manage.PartnerEmployee.APIParam.DeletePartnerEmployeeDomain;
import jp.co.muratec.domain.manage.PartnerEmployee.APIParam.InsertPartnerEmployeeDomain;
import jp.co.muratec.domain.manage.PartnerEmployee.APIParam.UpdatePartnerEmployeeDomain;
import jp.co.muratec.domain.manage.PartnerEmployee.APIResult.PartnerEmployeeListDomain;
import jp.co.muratec.mapper.manage.PartnerEmployeeMapper;

@Service
@Transactional(readOnly = true)
public class PartnerEmployeeService extends BaseManageService {

	@Autowired
	private PartnerEmployeeMapper partnerEmployeeMapper;
	
	private String getProgramId(){
		return programIdEnum.CSG_MNG.name();
	}
	
	public List<PartnerEmployeeListDomain> getPartnerEmployeeList(
		String lang,
		String employeeName,
		String employeeCode,
		Integer busyoNo
	) throws Exception{
		return partnerEmployeeMapper.getPartnerEmployeeList(
			lang, 
			searchStringCushion(employeeCode, matchType.partial), 
			searchStringCushion(employeeName, matchType.partial),
			busyoNo
		);
	}
	
	public void insertPartnerEmployee(
		InsertPartnerEmployeeDomain param
	) {
		partnerEmployeeMapper.insertPartnerEmployee(
			param.getEmployeeName(), 
			param.getBusyoNoA(), 
			param.getBusyoNoB(), 
			US.getUserId(), 
			getProgramId()
		);
	}
	
	public void updatePartnerEmployee(
		UpdatePartnerEmployeeDomain param
	) {
		partnerEmployeeMapper.updatePartnerEmployee(
			param.getNowEmployeeCode(), 
			param.getEmployeeName(), 
			param.getBusyoNoA(), 
			param.getBusyoNoB(), 
			US.getUserId(), 
			getProgramId(), 
			param.getEmployeeCode()
		);
	}
	
	public void deletePartnerEmployee(
		DeletePartnerEmployeeDomain param
	) {
		partnerEmployeeMapper.deletePartnerEmployee(param.getEmployeeCode());
	}
	
	
}
