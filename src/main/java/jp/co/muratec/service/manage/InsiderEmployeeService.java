package jp.co.muratec.service.manage;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.domain.manage.InsiderEmployee.APIParam.DeleteInsiderEmployeeDomain;
import jp.co.muratec.domain.manage.InsiderEmployee.APIParam.InsertInsiderEmployeeDomain;
import jp.co.muratec.domain.manage.InsiderEmployee.APIParam.UpdateInsiderEmployeeDomain;
import jp.co.muratec.domain.manage.InsiderEmployee.APIResult.InsiderEmployeeListDomain;
import jp.co.muratec.exception.UserNotExistsException;
import jp.co.muratec.mapper.manage.InsiderEmployeeMapper;

import java.sql.SQLException;
import org.springframework.jdbc.UncategorizedSQLException;
import jp.co.muratec.Util.domain.OracleErrorEnum;
import jp.co.muratec.Util.domain.programIdEnum;

@Service
@Transactional
public class InsiderEmployeeService extends BaseManageService {

	@Autowired
	private InsiderEmployeeMapper insiderEmployeeMapper; 
	
	private String getProgramId(){
		return programIdEnum.CSG_MNG.name();
	}
	
	public List<InsiderEmployeeListDomain> getInsiderEmployeeList(
		String lang, 
		String employeeCode, 
		String employeeName, 
		String departmentCode,
		String officeId, 
		Integer categoryNo2, 
		Integer categoryNo3
	) throws Exception{
		return insiderEmployeeMapper.getInsiderEmployeeList(
			lang, 
			searchStringCushion(employeeCode, matchType.partial), 
			searchStringCushion(employeeName, matchType.partial), 
			departmentCode,
			officeId, 
			categoryNo2,
			categoryNo3
		);
	}
	
	public void insertInsiderEmployee(
		InsertInsiderEmployeeDomain param
	) throws Exception {
		try {
			insiderEmployeeMapper.insertInsiderEmployee(
				param.getEmployeeCode(), 
				param.getBusyoNoA(), 
				param.getBusyoNoB(), 
				US.getUserId(), 
				getProgramId()
			);
		}catch(UncategorizedSQLException _sql_ex) {
				SQLException sql_ex = _sql_ex.getSQLException();
				OracleErrorEnum errorType = OracleErrorEnum.toEnum(sql_ex.getErrorCode());
				if(errorType == OracleErrorEnum.UserNotFound){
					System.out.println(errorType);
					throw new UserNotExistsException();
				}
				throw sql_ex;
		}catch(Exception ex) {	
			throw ex;
		}
	}
	
	public void updateInsiderEmployee(
		UpdateInsiderEmployeeDomain param
	) throws Exception {
		int isUpdated = insiderEmployeeMapper.updateInsiderEmployee(
				param.getEmployeeSeqno(),
				param.getEmployeeCode(), 
				param.getBusyoNoA(), 
				param.getBusyoNoB(), 
				US.getUserId(), 
				getProgramId()
			);
		if(isUpdated == 0){
			throw new UserNotExistsException();
		}
	}
	
	public void deleteInsiderEmployee(
		DeleteInsiderEmployeeDomain param
	) {
		insiderEmployeeMapper.deleteInsiderEmployee(
			param.getEmployeeSeqno()
		);
	}
	
}
