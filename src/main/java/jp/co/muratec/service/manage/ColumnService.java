package jp.co.muratec.service.manage;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.Util.domain.programIdEnum;
import jp.co.muratec.common.ErrorCode;
import jp.co.muratec.domain.manage.Column.LcKikaiDomain;
import jp.co.muratec.domain.manage.Column.APIParam.DeleteColumnParamDomain;
import jp.co.muratec.domain.manage.Column.APIParam.InsertColumnParamDomain;
import jp.co.muratec.domain.manage.Column.APIParam.UpdateColumnParamDomain;
import jp.co.muratec.domain.manage.Column.APIResult.ColumnDetailDomain;
import jp.co.muratec.domain.manage.Column.APIResult.ColumnListDomain;
import jp.co.muratec.mapper.manage.ColumnMapper;

@Service
@Transactional(readOnly = true)
public class ColumnService extends BaseManageService {

	@Autowired
	private ColumnMapper columnMapper;
	
	private String getProgramId(){
		return programIdEnum.CSG_MNG.name();
	}

	public List<ColumnListDomain> getDepartmentList(String lang){
		return columnMapper.getDepartmentList(lang);
	}
	
	public ColumnDetailDomain getDepartmentDetail(String columnCode) {
		return columnMapper.getDepartmentDetail(columnCode);
	}
	
	public void insertDepartment(InsertColumnParamDomain param) {
		columnMapper.insertDepartment(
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
	
	public void updateDepartment(UpdateColumnParamDomain param) {
		columnMapper.updateDepartment(
			param.getOdr() == null
				? 0
				: param.getOdr().intValue(), 
			param.getNameJa(), 
			param.getNameEn(), 
			param.getNameZh(), 
			param.getNameZw(), 
			US.getUserId(), 
			getProgramId(), 
			param.getColumnCode()
		);
	}
	
	public void deleteDepartment(DeleteColumnParamDomain param) {
		columnMapper.deleteDepartment(
			US.getUserId(), 
			getProgramId(), 
			param.getColumnCode()
		);
	}

	public List<ColumnListDomain> getLCList(String lang){
		return columnMapper.getLCList(lang);
	}
	
	public ColumnDetailDomain getLCDetail(String columnCode) {
		return columnMapper.getLCDetail(columnCode);
	}
	
	public void insertLC(InsertColumnParamDomain param) {
		columnMapper.insertLC(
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
	
	public void updateLC(UpdateColumnParamDomain param) {
		columnMapper.updateLC(
			param.getOdr() == null
				? 0
				: param.getOdr().intValue(), 
			param.getNameJa(), 
			param.getNameEn(), 
			param.getNameZh(), 
			param.getNameZw(), 
			US.getUserId(), 
			getProgramId(), 
			param.getColumnCode()
		);
	}
	
	public void deleteLC(DeleteColumnParamDomain param) {
		columnMapper.deleteLC(
			US.getUserId(), 
			getProgramId(), 
			param.getColumnCode()
		);
	}
	
	public List<ColumnListDomain> getClassList(String lang){
		return columnMapper.getClassList(lang);
	}
	
	public ColumnDetailDomain getClassDetail(String columnCode) {
		return columnMapper.getClassDetail(columnCode);
	}
	
	public void insertClass(InsertColumnParamDomain param) {
		columnMapper.insertClass(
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
	
	public void updateClass(UpdateColumnParamDomain param) {
		columnMapper.updateClass(
			param.getOdr() == null
				? 0
				: param.getOdr().intValue(), 
			param.getNameJa(), 
			param.getNameEn(), 
			param.getNameZh(), 
			param.getNameZw(), 
			US.getUserId(), 
			getProgramId(), 
			param.getColumnCode()
		);
	}
	
	public void deleteClass(DeleteColumnParamDomain param) {
		columnMapper.deleteClass(
			US.getUserId(), 
			getProgramId(), 
			param.getColumnCode()
		);
	}
	
	public List<ColumnListDomain> getModelList(String lang){
		List<ColumnListDomain> res = columnMapper.getModelList(lang);
		if(res!= null && res.size() > 0);
		for(ColumnListDomain item : res) {
			item.setLcList(columnMapper.selectLCkikai(lang, item.getColumnCode()));
		}
		return res;
	}
	
	public ColumnDetailDomain getModelDetail(String columnCode) {
		return columnMapper.getModelDetail(columnCode);
	}
	
	public void insertModel(InsertColumnParamDomain param) {
		Long seq = columnMapper.getCSGM14_SEQNO();
		columnMapper.insertModel(
			param.getOdr() == null
				? 0
				: param.getOdr().intValue(), 
			param.getNameJa(), 
			param.getNameEn(), 
			param.getNameZh(), 
			param.getNameZw(), 
			US.getUserId(), 
			getProgramId(),
			seq
		);
		if(param.getLcList() != null && param.getLcList().size() > 0) {
			for(LcKikaiDomain item : param.getLcList()) {
				item.setMdlCd(seq);
			}
			columnMapper.registCSGM25(param.getLcList(),getProgramId());
		}
	}
	
	public void updateModel(UpdateColumnParamDomain param) {
		columnMapper.updateModel(
			param.getOdr() == null
				? 0
				: param.getOdr().intValue(), 
			param.getNameJa(), 
			param.getNameEn(), 
			param.getNameZh(), 
			param.getNameZw(), 
			US.getUserId(), 
			getProgramId(), 
			param.getColumnCode()
		);
		columnMapper.delCSGM25(param.getColumnCode());
		if(param.getLcList() != null && param.getLcList().size() > 0) {
			Long code = (long) Long.parseLong(param.getColumnCode());
			for(LcKikaiDomain item : param.getLcList()) {
				item.setMdlCd(code);
			}
			columnMapper.registCSGM25(param.getLcList(),getProgramId());
		}
	}

	public void deleteModel(DeleteColumnParamDomain param) {
		columnMapper.deleteModel(
			US.getUserId(), 
			getProgramId(), 
			param.getColumnCode()
		);
		columnMapper.delCSGM25(param.getColumnCode());
	}

	public List<ColumnListDomain> getWorkList(String lang){
		return columnMapper.getWorkList(lang);
	}

	public ColumnDetailDomain getWorkDetail(String columnCode) {
		return columnMapper.getWorkDetail(columnCode);
	}

	public void insertWork(InsertColumnParamDomain param) {
		columnMapper.insertWork(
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

	public void updateWork(UpdateColumnParamDomain param) {
		columnMapper.updateWork(
			param.getOdr() == null
				? 0
				: param.getOdr().intValue(), 
			param.getNameJa(), 
			param.getNameEn(), 
			param.getNameZh(), 
			param.getNameZw(), 
			US.getUserId(), 
			getProgramId(), 
			param.getColumnCode()
		);
	}

	public void deleteWork(DeleteColumnParamDomain param) {
		columnMapper.deleteWork(
			US.getUserId(), 
			getProgramId(), 
			param.getColumnCode()
		);
	}

	public List<ColumnListDomain> getPartsList(String lang){
		return columnMapper.getPartsList(lang);
	}

	public ColumnDetailDomain getPartsDetail(String columnCode) {
		return columnMapper.getPartsDetail(columnCode);
	}

	public void insertParts(InsertColumnParamDomain param) {
		columnMapper.insertParts(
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

	public void updateParts(UpdateColumnParamDomain param) {
		columnMapper.updateParts(
			param.getOdr() == null
				? 0
				: param.getOdr().intValue(), 
			param.getNameJa(), 
			param.getNameEn(), 
			param.getNameZh(), 
			param.getNameZw(), 
			US.getUserId(), 
			getProgramId(), 
			param.getColumnCode()
		);
	}

	public void deleteParts(DeleteColumnParamDomain param) {
		columnMapper.deleteParts(
			US.getUserId(), 
			getProgramId(), 
			param.getColumnCode()
		);
	}
	
	public List<ColumnListDomain> getCsBusinessOfiiceList(String lang){
		return columnMapper.getCsBusinessOfiiceList(lang);
	}

	public ColumnDetailDomain getCsBusinessOfiiceDetail(String columnCode) {
		return columnMapper.getCsBusinessOfiiceDetail(columnCode);
	}

	public String insertBusinessOfiice(InsertColumnParamDomain param) {
		int checkExistence = columnMapper.getDataByBusinessNo(param.getBusinessNo());
		if(checkExistence > 0){
			return ErrorCode.Registerd.toString();
		}
		columnMapper.insertBusinessOfiice(
			param.getBusinessNo(),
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
		return null;
	}
	
	public String updateBusinessOfiice(UpdateColumnParamDomain param) {
		int changed = columnMapper.checkBusinessNoChanged(param.getColumnCode(), param.getBusinessNo());
		if(changed == 0){
			return ErrorCode.CanNotChange.toString();
		}
		columnMapper.updateBusinessOfiice(
			param.getOdr(), 
			param.getNameJa(), 
			param.getNameEn(), 
			param.getNameZh(), 
			param.getNameZw(), 
			US.getUserId(), 
			getProgramId(), 
			param.getColumnCode()
		);
		return null;
	}

	public void deleteBusinessOfiice(DeleteColumnParamDomain param) {
		columnMapper.deleteBusinessOfiice(
			US.getUserId(), 
			getProgramId(), 
			param.getColumnCode()
		);
	}
}
