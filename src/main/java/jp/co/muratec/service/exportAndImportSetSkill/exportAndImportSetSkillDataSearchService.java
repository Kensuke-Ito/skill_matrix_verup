package jp.co.muratec.service.exportAndImportSetSkill;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.google.common.collect.Lists;
import com.google.common.collect.Sets;

import jp.co.muratec.Util.domain.programIdEnum;
import jp.co.muratec.domain.exportAndImportSetSkill.EmplInfoResponse;
import jp.co.muratec.domain.exportAndImportSetSkill.MaxTermResponse;
import jp.co.muratec.domain.exportAndImportSetSkill.ModelReponse;
import jp.co.muratec.domain.exportAndImportSetSkill.ModelsForm;
import jp.co.muratec.domain.exportAndImportSetSkill.ResponseImport;
import jp.co.muratec.domain.exportAndImportSetSkill.dataDetailImport;
import jp.co.muratec.domain.exportAndImportSetSkill.dataExport;
import jp.co.muratec.domain.exportAndImportSetSkill.dataImport;
import jp.co.muratec.domain.exportAndImportSetSkill.dataRow;
import jp.co.muratec.domain.exportAndImportSetSkill.employeeInfoExport;
import jp.co.muratec.domain.exportAndImportSetSkill.exportAndImportSetSkillDataSearch;
import jp.co.muratec.domain.exportAndImportSetSkill.getDetailDataExport;
import jp.co.muratec.domain.exportAndImportSetSkill.listConditionExportData;
import jp.co.muratec.domain.exportAndImportSetSkill.listDataCheckImport;
import jp.co.muratec.domain.exportAndImportSetSkill.listLevelInfo;
import jp.co.muratec.domain.skillEdit.APIParam.RequestTypeEnum;
import jp.co.muratec.domain.exportAndImportSetSkill.SkillStatusDomain;
import jp.co.muratec.domain.skillEval.InternalUse.SkillEvalResultDomain;
import jp.co.muratec.mapper.exportAndImportSetSkill.exportAndImportSetSkillDataMapper;
import jp.co.muratec.mapper.skillEdit.SkillEditDataMapper;
import jp.co.muratec.service.common.UserService;
import jp.co.muratec.service.importExcel.CheckSkillOption;
import jp.co.muratec.service.skillEval.SkillEvalService;

@Service
@Transactional(readOnly = true)
public class exportAndImportSetSkillDataSearchService {
		
	@Autowired
	private exportAndImportSetSkillDataMapper mapper;

	@Autowired
	private SkillEditDataMapper SkillEditDataMapper;
	
	@Autowired
	private SkillEvalService skillEvalService;
	
	@Autowired
	private CheckSkillOption checkSkillOption;
	
	@Autowired
	private UserService userService;
	
	private String getProgramId_eval(){
        return programIdEnum.CSG_EVAL.name();
	}
	
	public exportAndImportSetSkillDataSearch getData(String lang,String departmentCode,String officeId,Long busyoNo,Long lcCode) {
		exportAndImportSetSkillDataSearch dataReponse = new exportAndImportSetSkillDataSearch();
		MaxTermResponse mterm = mapper.getMaxTerm(departmentCode, officeId, busyoNo);
		if(mterm == null ) mterm = new MaxTermResponse();
		List<EmplInfoResponse> empls = new ArrayList<EmplInfoResponse>();
		List<ModelReponse> mdls = new ArrayList<ModelReponse>();
		empls = mapper.getEmplInfo(lang,departmentCode,officeId,busyoNo,lcCode,mterm.getYear());
		mdls = mapper.getModel(lang,departmentCode,officeId,busyoNo,lcCode,mterm.getYear());

		dataReponse.setEmplInfos(empls);
		dataReponse.setMdls(mdls);
		dataReponse.setMterm(mterm);
		return dataReponse;
	}

	public List<dataExport> getDataExportSetSkill(List<listConditionExportData> condition, String lang, Integer nowyear){
		List<dataExport> response = new ArrayList<dataExport>();
		// Integer nowyear = checkSkillLvMapper.GetNowYear();
		for(int i = 0 ; i < condition.size(); i++) {
			dataExport itemdata = new dataExport();
			employeeInfoExport emplInfo = new employeeInfoExport();
			emplInfo = mapper.getEmplInfoExport(condition.get(i).getSyain(), lang);
								
			List<getDetailDataExport> dataDetail = new ArrayList<getDetailDataExport>();
			dataDetail = mapper.getDataDetail(condition.get(i).getSyain(),condition.get(i).getModel(), lang, nowyear);
			
			Set<Long> mdlcds =  areas(dataDetail);
			List<listLevelInfo> levelList = getLevelInfo(condition.get(i).getSyain(),lang,mdlcds,nowyear);
			for(int j = 0; j < levelList.size(); j++) {
				for(int k = 0; k < dataDetail.size(); k++) {
					if(dataDetail.get(k).getMdlcd() == levelList.get(j).getMdlcd()) {
						dataDetail.get(k).setBeginLv(levelList.get(j).getBeginLv());
						dataDetail.get(k).setNowLv(levelList.get(j).getNowLv());
					}
				}
			}
			itemdata.setEmplInfo(emplInfo);
			itemdata.setDataDetailList(dataDetail);
			response.add(itemdata);
		}
				
		return response;
	}
	
	public List<listLevelInfo> getLevelInfo(String syain,String lang, Set<Long> mdlcds, Integer year) {
		List<listLevelInfo> levelInfos = new ArrayList<listLevelInfo>();	
		for(Long item: mdlcds) {
			listLevelInfo level = new listLevelInfo();
			List<SkillEvalResultDomain> SkillEvalResult = skillEvalService.getSkillEvalTable(syain, year, lang);
			List<SkillEvalResultDomain> MatchedSkillEvalList = 
											SkillEvalResult.stream()
											.filter(
												el ->
													el.getYear() == year &&
													el.getSyain().equals(syain) &&
													el.getModelCode() == item
											).collect(Collectors.toList());
			if(MatchedSkillEvalList.size() > 0) {
				SkillEvalResultDomain MatchedSkillEval = MatchedSkillEvalList.get(0);
				level.setBeginLv(MatchedSkillEval.getBeginLv());
				level.setNowLv(MatchedSkillEval.getNowLv());
				level.setMdlcd(item);				
			}	
			levelInfos.add(level);
		}		
		return levelInfos;
	}
	
	public Set<Long> areas(final List<getDetailDataExport> dataDetails) {
	    Set<Long> areas = new HashSet<>();
	    for(final getDetailDataExport dataDetail: dataDetails) {
	        areas.add(dataDetail.getMdlcd());
	    }
	    return areas;
	}
	
	public ResponseImport importDataSetSkill(List<dataImport> data,String lang, Integer year) throws Exception {
		List<String> fileNameSucces = new ArrayList<String>();
		List<String> fileNameFail = new ArrayList<String>();
		
		ResponseImport res = new ResponseImport();
		for(int i = 0; i < data.size(); i++) {
			if(data.get(i).getDetail().size() == 0) {
				continue;
			}						
			String checkSyain = mapper.checkExistSyain(data.get(i).getSyain(),year);
						
			if(checkSyain == null || checkSyain.contentEquals("")) {
				fileNameFail.add(data.get(i).getFileName());
				continue;
			}else {
				fileNameSucces.add(data.get(i).getFileName());
				//
				List<listDataCheckImport> listData = mapper.getDataCheckImport(data.get(i).getSyain(),lang,year); 
				//
				for(int j = 0 ; j < data.get(i).getDetail().size(); j++) {										
					processSheet(data.get(i).getDetail().get(j),data.get(i).getSyain(), listData,year);
				}
			}
		}		
		res.setFileNameFail(fileNameFail);
		res.setFileNameSucces(fileNameSucces);
		return res;
	}
	
	// process for 1 sheet
	public void processSheet(List<dataDetailImport> data, String syain, List<listDataCheckImport> dataCheck, Integer year) throws Exception{
		String userid = userService.getUserId();
		
		for(int i = 0 ; i < data.size(); i++) {
			if(data.get(i).getSheetName().equals(data.get(i).getMdlName()) == false) {
				continue;
			}
			dataRow dataOneRow = new dataRow();
			Integer status =  getSatus(data.get(i).getLcName(),data.get(i).getClsName(),data.get(i).getMdlName(),dataCheck);
			if(status == null || status == 0) {
				continue;
			}
			dataOneRow.setInit(Integer.parseInt(data.get(i).getInit()));
			dataOneRow.setTgt(Integer.parseInt(data.get(i).getTgt()));
			dataOneRow.setRst(Integer.parseInt(data.get(i).getRst()));
			dataOneRow.setTrng(Integer.parseInt(data.get(i).getTrng()));
			dataOneRow.setSkl_cd(Long.parseLong(data.get(i).getSkillCode()));
			dataOneRow.setUserid(userid);
			dataOneRow.setSyain(syain);	
			if(checkExistCSG02(Long.parseLong(data.get(i).getSkillCode()), syain, year) == false) {
				//resigter here
				RegisterByStatus(status,dataOneRow, year);							
			}
			else {
				//update here
				UpdateByStatus(status,dataOneRow, year);
			}
		}
	}

	public Integer getSatus(String lcName, String clsName, String mdlName, List<listDataCheckImport> dataCheck) {
		Integer status = 0;
		for(int i = 0; i < dataCheck.size() ; i ++) {
			if(lcName.equals(dataCheck.get(i).getLcnm()) 
			&& clsName.equals(dataCheck.get(i).getClsnm()) 
			&& mdlName.equals(dataCheck.get(i).getMdlnm())) {
				return status = dataCheck.get(i).getStatus();
			}
		}
		return status;
	}
	public Boolean checkExistCSG02(Long sklcd, String syain, Integer year){
		String res = mapper.checkExistCSG02(sklcd, syain, year);
		if(res == null || res.equals("")) {
			return false;
		}
		return true;
	}
	
	public void UpdateByStatus(Integer status,dataRow data, Integer year) {
		if(status == 1 || status == 2) {
			data.setRst(null);
			data.setTrng(null);
		}
		else if(status == 3 || status == 4) {
			data.setInit(null);
			data.setTgt(null);
		}
		mapper.update(data,year);
	}
	
	public void RegisterByStatus(Integer status, dataRow data, Integer year) {
		if(status == 1 || status == 2) {
			data.setRst(null);
			data.setTrng(null);
		}
		else if(status == 3 || status == 4) {
			data.setInit(null);
			data.setTgt(null);
		}
		mapper.register(data,year);
	}
	
	// check exist code
	public Long CheckExitsData(String data, int code) throws Exception {
		Long res;
		Long result = 0L;
		if (code == 1) { // check Lc_name
			res = checkSkillOption.getLC(data);
			if (res != null) {
				result = res;
			}
		}
		else if (code == 2) { // check cls_name
			res = checkSkillOption.getClass(data);
			if (res != null) {
				result = res;
			}
		}
		else if (code == 3) { // check model_name
			res = checkSkillOption.getModel(data);
			if (res != null) {
				result = res;
			}
		}
		return result;
	}
	
	//public getDataRow()

	public void approveModelsForm(ModelsForm modelsForm) throws Exception {
		for (int i = 0; i < modelsForm.getUserModelData().length; i++) {
			listConditionExportData item = modelsForm.getUserModelData()[i];
			for (int j = 0; j < item.getModel().size(); j++) {
				List<listDataCheckImport> listDataCSG01 = mapper.getListCSG01(item.getModel().get(i).getMdlcd(), item.getSyain(), modelsForm.getYear());
				for (int k = 0; k < listDataCSG01.size(); k++) {
					listDataCheckImport itemSearchCSG01 = listDataCSG01.get(i);
					List<SkillStatusDomain> listSkillData = mapper.getListCSG02(itemSearchCSG01.getLccd(), itemSearchCSG01.getClscd(), 
																				itemSearchCSG01.getMdlcd(), item.getSyain(), modelsForm.getYear());
					String year = Long.toString(modelsForm.getYear());
					String LCCD = Long.toString(itemSearchCSG01.getLccd());
					String CLSCD = Long.toString(itemSearchCSG01.getClscd());
					String MDLCD = Long.toString(itemSearchCSG01.getMdlcd());
					if(listSkillData !=null && listSkillData.size() > 0) {
						mapper.updateEvalEditData(listSkillData, item.getSyain(), Integer.parseInt(year), modelsForm.getUsrId(), getProgramId_eval());
					}
					mapper.updateForApprove(modelsForm.getUsrId(), modelsForm.getEvaluate(), getProgramId_eval(), item.getSyain(), Integer.parseInt(year), 
							Integer.parseInt(LCCD), Integer.parseInt(CLSCD), Integer.parseInt(MDLCD), itemSearchCSG01.getStatus());
				}
			}
			
		}
	}
}
