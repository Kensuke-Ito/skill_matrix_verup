package jp.co.muratec.service.importExcel;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import java.util.regex.Pattern;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.TransactionStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.DefaultTransactionDefinition;

import jp.co.muratec.Util.domain.DateGetEnum;
import jp.co.muratec.Util.domain.programIdEnum;
import jp.co.muratec.common.domain.ApiResponseDomain;
import jp.co.muratec.domain.importExcel.BusyoMasterDataDomain;
import jp.co.muratec.domain.importExcel.ColumnMasterDataDomain;
import jp.co.muratec.domain.importExcel.EmpMasterDataDomain;
import jp.co.muratec.domain.importExcel.ErrorDataDomain;
import jp.co.muratec.domain.importExcel.EvalMasterDataImport;
import jp.co.muratec.domain.importExcel.EvaluatorForUpdateDomain;
import jp.co.muratec.domain.importExcel.ExcelConst;
import jp.co.muratec.domain.importExcel.FlagImportDomain;
import jp.co.muratec.domain.importExcel.InsertBusyoDomain;
import jp.co.muratec.domain.importExcel.InsertColumnParamDomain;
import jp.co.muratec.domain.importExcel.InsertEvaluatorDomain;
import jp.co.muratec.domain.importExcel.InsertImportDomain;
import jp.co.muratec.domain.importExcel.InsertInsiderEmployeeeDomain;
import jp.co.muratec.domain.importExcel.InsertLevelDomain;
import jp.co.muratec.domain.importExcel.InsertPartnerEmployeeDomain;
import jp.co.muratec.domain.importExcel.InsiderEmployeeForUpdateDomain;
import jp.co.muratec.domain.importExcel.LevelForUpdateDomain;
import jp.co.muratec.domain.importExcel.LvMasterDataImport;
import jp.co.muratec.domain.importExcel.ManualImportDomain;
import jp.co.muratec.domain.importExcel.PartnerMasterDataDomain;
import jp.co.muratec.domain.importExcel.ResponseDomain;
import jp.co.muratec.domain.importExcel.SkillDetailForUpdate;
import jp.co.muratec.domain.importExcel.SkillImportData;
import jp.co.muratec.domain.importExcel.UploadReq;
import jp.co.muratec.domain.manage.Column.LcKikaiDomain;
import jp.co.muratec.mapper.importExcel.ImportSkillMapper;
import jp.co.muratec.mapper.importExcel.InsertPartnerEmployeeMapper;
import jp.co.muratec.mapper.manage.ColumnMapper;
import jp.co.muratec.mapper.dialogs.LcDialogMapper;
import jp.co.muratec.mapper.importExcel.ImportBusyoMapper;
import jp.co.muratec.mapper.importExcel.ImportColumnMapper;
import jp.co.muratec.mapper.importExcel.ImportEvaluatorMapper;
import jp.co.muratec.mapper.importExcel.ImportInsiderEmployeeMapper;
import jp.co.muratec.mapper.importExcel.ImportLevelMapper;
import jp.co.muratec.service.common.UserService;

@Service
@Transactional(readOnly = true)
public class ImportDataService {

	@Autowired
	private CheckSkillOption checkSkillOption;

	@Autowired
	private ImportSkillMapper importDataMapper;

	@Autowired
	protected UserService US;
	
	@Autowired
	private ImportLevelMapper importLevelMapper;
	
	@Autowired
	private ImportEvaluatorMapper importEvaluatorMapper;
	
	@Autowired
	private ImportInsiderEmployeeMapper importInsiderEmployeeMapper;
 
	@Autowired
	private InsertPartnerEmployeeMapper insertPartnerEmployeeMapper;
	
	@Autowired
	private ImportBusyoMapper importBusyoMapper;
	
	@Autowired
	private ImportColumnMapper importColumnMapper;
	
	// @Autowired
	// UtilService util;

	/**************************
	 * TransactionManager
	 **************************/
	@Autowired
	PlatformTransactionManager txManager;

	private final PlatformTransactionManager transactionManager;

	private String getProgramId() {
		return programIdEnum.CSG_MNG.name();
	}

	public ImportDataService(PlatformTransactionManager transactionManager) {
		this.transactionManager = transactionManager;
	}

	public ApiResponseDomain<ResponseDomain> importData(UploadReq importRequest,Integer parentMasterId) throws Exception {
		ApiResponseDomain<ResponseDomain> response = new ApiResponseDomain<ResponseDomain>();
//		XSSFWorkbook wb = new XSSFWorkbook(importRequest.getFile().getInputStream());
//		XSSFSheet sheet = wb.getSheetAt(0);
//		if(parentMasterId == 0) {
//			response.setResult(processReadSkillDataExcel(sheet));
//		}
//		else if(parentMasterId == 1) {
//			response.setResult(processReadLevelDataExcel(sheet));
//		}
//		else if(parentMasterId == 2) {
//			response.setResult(processReadEvaluatorDataExcel(sheet));
//		}
//		else if(parentMasterId == 3) {
//			response.setResult(processReadInsiderEmployeeDataExcel(sheet));
//		}
//		else if(parentMasterId == 4) {	
//			response.setResult(processReadPartnerEmployeeDataExcel(sheet));
//		}
//		else if(parentMasterId == 5) {
//			response.setResult(processReadBusyoDataExcel(sheet));
//		}	
//		else if(parentMasterId == 6) {
//			response.setResult(processReadColumnDataExcel(sheet));
//		}
//		wb.close();
		return response;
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
		else if (code == 4) { // check parts_name
			res = checkSkillOption.getParts(data);
			if (res != null) {
				result = res;
			}
		}
		else if (code == 5) { // check work_name
			res = checkSkillOption.getWork(data);
			if (res != null) {
				result = res;
			}
		}
		else if (code == 6) { // check busyo_name
			res = checkSkillOption.getBusyo(data);
			if (res != null) {
				result = res;
			}
		}
		
//		else if (code == 7) { // check employee name
//			String temp = checkSkillOption.getEmployee(data);
//			if (temp != null) {
//				result = Long.parseLong(temp);
//			}
//		}
////		
//		else if(code == 8) {
//			String res = checkSkillOption.getDepartment(data);
//			if (res != null) {
//				result = res;
//			}
//		}
		return result;
	}
	
	//get  LC_CD,  CLS_CD,  MDL_CD for update Skill
	public SkillDetailForUpdate getSequenceForUpdateSkill(Long skillCode) {
		SkillDetailForUpdate skillDetail = new SkillDetailForUpdate();
		skillDetail = checkSkillOption.getSequenceForUpdateSkill(skillCode);
		return skillDetail;
	}
	
	public LevelForUpdateDomain getSequenceForUpdateLevel(int lvSeqNo) {
		LevelForUpdateDomain levelDetail = new LevelForUpdateDomain();
		levelDetail = checkSkillOption.getSequenceForUpdateLevel(lvSeqNo);
		return levelDetail;
	}
	
	public EvaluatorForUpdateDomain getSequenceForUpdateEvaluator(int evaluatorSeqno) {
		EvaluatorForUpdateDomain evaluatorDetail = new EvaluatorForUpdateDomain();
		evaluatorDetail = checkSkillOption.getSequenceForUpdateEvaluator(evaluatorSeqno);
		return evaluatorDetail;
	}
	
	public InsiderEmployeeForUpdateDomain getSequenceForUpdateInsiderEmployee(int employeeSeqno) {
		InsiderEmployeeForUpdateDomain insiderEmployeeDetail = new InsiderEmployeeForUpdateDomain();
		insiderEmployeeDetail = checkSkillOption.getSequenceForUpdateInsiderEmployee(employeeSeqno);
		return insiderEmployeeDetail;
	}

	public ApiResponseDomain<ResponseDomain> processSkillDataExcel(List<SkillImportData> skillMasterDataImport) throws Exception {
		ApiResponseDomain<ResponseDomain> response = new ApiResponseDomain<ResponseDomain>();
		TransactionStatus txStatus = transactionManager.getTransaction(new DefaultTransactionDefinition());
		List<ErrorDataDomain> errorList = new ArrayList<ErrorDataDomain>();
		ResponseDomain importResult = new ResponseDomain();
		
		 try {
			String cellValue = "";
			int errorCount = 0, successCount = 0, rowDataIndex = 2;
			for (int i = 0 ; i < skillMasterDataImport.size();i++) {
				int sizeManuals = skillMasterDataImport.get(i).getManualLists().size();
				int sizeBusyos = skillMasterDataImport.get(i).getBusyoLists().size();
				int updateRow = sizeManuals >= sizeBusyos ? sizeManuals : sizeBusyos;
				InsertImportDomain rowData = new InsertImportDomain();
				
				if(this.checkDataEmpty(skillMasterDataImport.get(i))) {
					rowDataIndex = rowDataIndex + updateRow + 1;
					
					continue;
				}
				
				// check value for Skill Code
				cellValue = skillMasterDataImport.get(i).getSkill().getSklCd();
				if (!cellValue.equals("")) {
					rowData.setSklCd(Long.parseLong(cellValue));
				}
	
				// check value for Action_Flag
				cellValue = skillMasterDataImport.get(i).getSkill().getActionFlag();
				if (!cellValue.equals("")) {
					rowData.setActionFlag(Integer.parseInt(cellValue));
				}
				
				if (rowData.getActionFlag() == 2 || rowData.getActionFlag() == 3) {
					if(rowData.getSklCd() == null) {
						errorList.add(this.createItemError("スキルコード", rowDataIndex, ExcelConst.REQUIRED_FOR_UPDATE));
						errorCount += 1;
						rowDataIndex = rowDataIndex + updateRow + 1;
						continue;
					}
					else{
						Integer delFlag = importDataMapper.getDELFLG(rowData.getSklCd());
						if(delFlag != null && delFlag == 9) {
							errorList.add(this.createItemError("スキルコード", rowDataIndex, ExcelConst.HAS_DELETED));
							errorCount += 1;
							rowDataIndex = rowDataIndex + updateRow + 1;
							continue;
						}
					}
				}
				
				// check value for LC_NAME
				cellValue = skillMasterDataImport.get(i).getSkill().getLcNm();
				if (cellValue.equals("")) {				
						errorList.add(this.createItemError("\u6A5F\u7A2E:L/C", rowDataIndex, ExcelConst.REQUIRED));
						rowData.setRegisFlag(false);
						errorCount += 1;								
				} else {
					Long checkExist = CheckExitsData(cellValue, 1);
					if (checkExist == 0L) {		
						errorList.add(this.createItemError("\u6A5F\u7A2E:L/C", rowDataIndex, ExcelConst.NOT_EXIST));
						rowData.setRegisFlag(false);
						errorCount += 1;				
					}else {
						rowData.setLc(checkExist);
					}					
				}
	
				// check value for Class_Name
				cellValue = skillMasterDataImport.get(i).getSkill().getClsNm();
				if (cellValue.equals("")) {
					errorList.add(this.createItemError("分類", rowDataIndex, ExcelConst.REQUIRED));
					rowData.setRegisFlag(false);
					errorCount += 1;
				} else {
					Long checkExist = CheckExitsData(cellValue, 2);
					if (checkExist == 0L) {
						errorList.add(this.createItemError("分類", rowDataIndex, ExcelConst.NOT_EXIST));
						rowData.setRegisFlag(false);
						errorCount += 1;
					}else {
						rowData.setCls(checkExist);
					}					
				}
	
				// check value for Model_Name
				cellValue = skillMasterDataImport.get(i).getSkill().getMdlNm();
				if (cellValue.equals("")) {
					errorList.add(this.createItemError("機種", rowDataIndex, ExcelConst.REQUIRED));
					rowData.setRegisFlag(false);
					errorCount += 1;
				} else {
					Long checkExist = CheckExitsData(cellValue, 3);
					if (checkExist == 0L) {
						errorList.add(this.createItemError("機種", rowDataIndex, ExcelConst.NOT_EXIST));
						rowData.setRegisFlag(false);
						errorCount += 1;
					}else {
						rowData.setModel(checkExist);
					}
					
				}
	
				// check value for Work_Name
				cellValue = skillMasterDataImport.get(i).getSkill().getWrkNm();
				if (cellValue.equals("")) {
					errorList.add(this.createItemError("作業", rowDataIndex, ExcelConst.REQUIRED));
					rowData.setRegisFlag(false);
					errorCount += 1;
				} else {
					Long checkExist = CheckExitsData(cellValue, 5);
					if (checkExist == 0L) {
						errorList.add(this.createItemError("作業", rowDataIndex, ExcelConst.NOT_EXIST));
						rowData.setRegisFlag(false);
						errorCount += 1;
					}else {
						rowData.setWork(checkExist);
					}					
				}
	
				// check value for Parts_NAME
				cellValue = skillMasterDataImport.get(i).getSkill().getPtNm();
				if (cellValue.equals("")) {
					errorList.add(this.createItemError("部位", rowDataIndex, ExcelConst.REQUIRED));
					rowData.setRegisFlag(false);
					errorCount += 1;
				} else {
					Long checkExist = CheckExitsData(cellValue, 4);
					if (checkExist == 0L) {
						errorList.add(this.createItemError("部位", rowDataIndex, ExcelConst.NOT_EXIST));
						rowData.setRegisFlag(false);
						errorCount += 1;					
					}
					else {
						rowData.setParts(checkExist);
					}
					
				}
	
				// check value for displayorder
				cellValue = skillMasterDataImport.get(i).getSkill().getOdr();
				if(!cellValue.equals("")) {
					if (!Pattern.compile("[0-9]{1,}", Pattern.CASE_INSENSITIVE).matcher(cellValue).matches()) {
						errorList.add(this.createItemError("表示順", rowDataIndex, ExcelConst.NOT_INTEGER));
						rowData.setRegisFlag(false);
						errorCount += 1;
					} else if (Integer.parseInt(cellValue) > 9999 || Integer.parseInt(cellValue) < 0) {
						errorList.add(this.createItemError("表示順", rowDataIndex, ExcelConst.ODR_EXCEED));
						rowData.setRegisFlag(false);
						errorCount += 1;					
					} else {
						rowData.setOdr(Integer.parseInt(cellValue));
					}
				}
				
				// check value for DayEnable
				cellValue = skillMasterDataImport.get(i).getSkill().getDyEnable();
				if (!cellValue.equals("") && cellValue != null) {
					rowData.setDayEnable(cellValue.replaceAll("/", ""));
				}
				
				// check requiredFlag
				cellValue = skillMasterDataImport.get(i).getSkill().getRequiredFlg();
				if (!cellValue.equals("")) {
					rowData.setRequiredFlag(Integer.parseInt(cellValue));
				} 
	
				// check value for NameJA
				cellValue = skillMasterDataImport.get(i).getSkill().getSkillNameJA();
				if (cellValue.equals("")) {
					errorList.add(this.createItemError("Name_JA", rowDataIndex, ExcelConst.REQUIRED));
					rowData.setRegisFlag(false);
					errorCount += 1;					
				} else {
					rowData.setSkillNameJA(cellValue);
				}
	
				// check value for Skill Name_JA detail
				cellValue = skillMasterDataImport.get(i).getSkill().getSkillDetailJA();
				if (!cellValue.equals("")) {
					rowData.setSkillDetailJA(cellValue);
				}
	
				// check value for Name_EN
				cellValue = skillMasterDataImport.get(i).getSkill().getSkillNameEN();
				if (cellValue.equals("")) {
					errorList.add(this.createItemError("Name_EN", rowDataIndex, ExcelConst.REQUIRED));
					rowData.setRegisFlag(false);
					errorCount += 1;			
				} else {
					rowData.setSkillNameEN(cellValue);
				}
				//
				// check value for skill Name_En detail
				cellValue = skillMasterDataImport.get(i).getSkill().getSkillDetailEN();
				if (!cellValue.equals("")) {
					rowData.setSkillDetailEN(cellValue);
				}
	
				// check value for Name_ZH
				cellValue = skillMasterDataImport.get(i).getSkill().getSkillNameZH();
				if (cellValue.equals("")) {
					errorList.add(this.createItemError("Name_ZH", rowDataIndex, ExcelConst.REQUIRED));
					rowData.setRegisFlag(false);
					errorCount += 1;
				} else {
					rowData.setSkillNameZH(cellValue);
				}
	
				// check value for skill Name_Zh detail
				cellValue = skillMasterDataImport.get(i).getSkill().getSkillDetailZH();
				if (!cellValue.equals("")) {
					rowData.setSkillDetailZH(cellValue);
				}
	
				// check value for Name_ZW
				cellValue = skillMasterDataImport.get(i).getSkill().getSkillNameZW();
				if (cellValue.equals("")) {
					errorList.add(this.createItemError("Name_ZW", rowDataIndex, ExcelConst.REQUIRED));
					rowData.setRegisFlag(false);
					errorCount += 1;
				
				} else {
					rowData.setSkillNameZW(cellValue);
				}
				
				//  check value for skill Name_ZW detail
				cellValue = skillMasterDataImport.get(i).getSkill().getSkillDetailZW();
				if (!cellValue.equals("")) {
					rowData.setSkillDetailZW(cellValue);
				}
	
				//  register process
				if ((rowData.getActionFlag() == 0 || rowData.getActionFlag() == 1)
						&& rowData.getRegisFlag() == true) {
					// register
					Long skillCode = importDataMapper.getCSGM20SEQ();
					importDataMapper.insertSkillExcel(
							// rowData.getSklCd() == null ? skillCode : rowData.getSklCd(),
							skillCode, 
							rowData.getLc(), 
							rowData.getCls(), 
							rowData.getModel(), 
							rowData.getWork(),
							rowData.getParts(), rowData.getSkillNameJA(),
							rowData.getSkillDetailJA() == null ? "" : rowData.getSkillDetailJA(),
							rowData.getSkillNameEN(),
							rowData.getSkillDetailEN() == null ? "" : rowData.getSkillDetailEN(),
							rowData.getSkillNameZH(),
							rowData.getSkillDetailZH() == null ? "" : rowData.getSkillDetailZH(),
							rowData.getSkillNameZW(),
							rowData.getSkillDetailZW() == null ? "" : rowData.getSkillDetailZW(),
							rowData.getOdr() == null ? 0 : rowData.getOdr().intValue(),
							(rowData.getDayEnable() == null || rowData.getDayEnable().length() == 0)
									? DateGetEnum.Date.getNowTime()
									: rowData.getDayEnable(),
							rowData.getRequiredFlag() == null ? 0 : rowData.getRequiredFlag(),
									US.getUserId(), getProgramId()
									);
					
					successCount += 1;
					ResponseDomain importResultAdd = new ResponseDomain();
					importResultAdd = ProcessManualAndTargetBusyo(skillCode,skillMasterDataImport.get(i),rowDataIndex + 1);
					errorCount += importResultAdd.getError();
					for(ErrorDataDomain obj: importResultAdd.getErrorContentList()) {
						errorList.add(obj);
					}
				}
				else if(rowData.getActionFlag() == 2 || rowData.getActionFlag() == 3) {
					if (rowData.getActionFlag() == 2) {
						SkillDetailForUpdate skillDetail = new SkillDetailForUpdate();
						skillDetail = getSequenceForUpdateSkill(rowData.getSklCd());
						if(rowData.getLc() == null) {
							rowData.setLc(skillDetail.getLcCd());
						}
						if(rowData.getCls() == null) {
							rowData.setCls(skillDetail.getClsCd());
						}
						if(rowData.getModel() == null) {
							rowData.setModel(skillDetail.getMdlCd());
						}
						importDataMapper.updateSkillExcel(
								rowData.getSklCd(),
								rowData.getLc(), 
								rowData.getCls(),
								rowData.getModel(), rowData.getWork(), rowData.getParts(), rowData.getSkillNameJA(),
								rowData.getSkillDetailJA(),
								rowData.getSkillNameEN(),
								rowData.getSkillDetailEN(),
								rowData.getSkillNameZH(),
								rowData.getSkillDetailZH(),
								rowData.getSkillNameZW(),
								rowData.getSkillDetailZW(),
								rowData.getOdr(),
								(rowData.getDayEnable() == null || rowData.getDayEnable().length() == 0)
											? DateGetEnum.Date.getNowTime()
											: rowData.getDayEnable(),
								rowData.getRequiredFlag(), 
								US.getUserId(), 
								getProgramId());
						successCount += 1;
					}
					else if (rowData.getActionFlag() == 3) {
						importDataMapper.deleteSkillExcel(rowData.getSklCd(), US.getUserId(), getProgramId());
						successCount += 1;
						// delete
					}
					
					 ResponseDomain importResultAdd = new ResponseDomain();
					 importResultAdd = ProcessManualAndTargetBusyo(rowData.getSklCd(),skillMasterDataImport.get(i),rowDataIndex + 1);
					 errorCount += importResultAdd.getError();
					 for(ErrorDataDomain obj: importResultAdd.getErrorContentList()) {
						 errorList.add(obj);
					 }
				}
				
				rowDataIndex = rowDataIndex + updateRow + 1;
			}
			
			importResult.setSuccess(successCount); // number row insert success
			importResult.setError(errorCount); // number row insert error
			importResult.setErrorContentList(errorList); // list error
			response.setResult(importResult);
			// result.setImportResult(importResult);
			 transactionManager.commit(txStatus);
		 } 
		 catch (Exception e) {
			 transactionManager.rollback(txStatus);
		 	throw e;
		 }

		return response;

	}

	private ResponseDomain ProcessManualAndTargetBusyo(Long skillCode, SkillImportData skillMasterDataImport, int row) throws Exception {
		List<ErrorDataDomain> errorList = new ArrayList<ErrorDataDomain>();
		ResponseDomain importResult = new ResponseDomain();
		List<ManualImportDomain> manualList = new ArrayList<ManualImportDomain>();
		List<FlagImportDomain> flagList = new ArrayList<FlagImportDomain>();
		String cellValue = "";
		//String endLoop = "";
		int errorCount = 0, rowDataIndex = row;
		for(int i = 0 ; i < skillMasterDataImport.getManualLists().size() ; i++) {		
			ManualImportDomain manualData = new ManualImportDomain();
				// Check manual code
				cellValue = skillMasterDataImport.getManualLists().get(i).getManualSeq();
				if (!cellValue.equals("")) {
					manualData.setManualSeq(Long.parseLong(cellValue));
				}

				// manual name
				cellValue = skillMasterDataImport.getManualLists().get(i).getManualName();
				if (!cellValue.equals("")) {
					manualData.setManualName(cellValue);
				}

				// manual url
				cellValue = skillMasterDataImport.getManualLists().get(i).getManualUrl();
				if (!cellValue.equals("")) {
					manualData.setManualUrl(cellValue);
				}
				
				// actionflag
				cellValue = skillMasterDataImport.getManualLists().get(i).getActionFlag();
				if (!cellValue.equals("")) {
					manualData.setActionFlag(Integer.parseInt(cellValue));
				}
				
				// manual lang
				cellValue = skillMasterDataImport.getManualLists().get(i).getLang();
				if(manualData.getManualSeq() == null  && manualData.getManualName() == null 
						&& manualData.getManualUrl() == null && manualData.getActionFlag() == 0 
						&& cellValue == "") {
					
				}
				else {
					if (cellValue.equals("")) {
						if(manualData.getActionFlag() == 2 || manualData.getActionFlag() == 3) {
							errorList.add(this.createItemError("Lang", rowDataIndex, ExcelConst.REQUIRED_FOR_UPDATE));
						}
						if(manualData.getActionFlag() == 1 || manualData.getActionFlag() == 0) {
							errorList.add(this.createItemError("Lang", rowDataIndex, ExcelConst.REQUIRED));
						}			
						manualData.setRegisFlag(false);
						manualData.setUpdateFlag(false);
						errorCount += 1;
					} else {
						manualData.setLang(cellValue);
					}
					
					// in the case not register
					if ((manualData.getActionFlag() != 0 && manualData.getActionFlag() != 1) && (manualData.getManualSeq() == null)) {
						errorList.add(this.createItemError("マニュアル番号", rowDataIndex, ExcelConst.REQUIRED_FOR_UPDATE));
						manualData.setUpdateFlag(false);
						errorCount += 1;
							
					}
					
					if(manualData.getActionFlag() == 2) {
						if (manualData.getManualName() == null) {
							errorList.add(this.createItemError("名称", rowDataIndex, ExcelConst.REQUIRED));
							manualData.setRegisFlag(false);
							errorCount += 1;
						}
						if(manualData.getManualUrl() == null) {
							errorList.add(this.createItemError("URL", rowDataIndex, ExcelConst.REQUIRED));
							manualData.setRegisFlag(false);
							errorCount += 1;
						}	
					}
					// in the case register
					if (manualData.getActionFlag() == 0 || manualData.getActionFlag() == 1 ) {
						if (manualData.getManualName() == null) {
							errorList.add(this.createItemError("名称", rowDataIndex, ExcelConst.REQUIRED));
							manualData.setRegisFlag(false);
							errorCount += 1;
						}
						if(manualData.getManualUrl() == null) {
							errorList.add(this.createItemError("URL", rowDataIndex, ExcelConst.REQUIRED));
							manualData.setRegisFlag(false);
							errorCount += 1;
						}					
					}			
						manualList.add(manualData);
				}
			rowDataIndex++;
		}		


		// process Flag
		rowDataIndex = row;
		for(int j = 0 ; j < skillMasterDataImport.getBusyoLists().size() ;j++) {	
				FlagImportDomain flagData = new FlagImportDomain();		
				// ID
				cellValue = skillMasterDataImport.getBusyoLists().get(j).getId();
				if (!cellValue.equals("")) {
					flagData.setId(Long.parseLong(cellValue));
				}
				// actionFlag
				cellValue = skillMasterDataImport.getBusyoLists().get(j).getActionFlag();
				if (!cellValue.equals("")) {
					flagData.setActionFlag(Integer.parseInt(cellValue));
				}
				
				// department/base
				cellValue = skillMasterDataImport.getBusyoLists().get(j).getBusyoName();
				
				if(flagData.getId() == null && flagData.getActionFlag() == 0 && cellValue == "") {
					
				}
				else {
					if (flagData.getActionFlag() != 3) {
						if (cellValue.equals("")) {
							errorList.add(this.createItemError("カテゴリ2", rowDataIndex, ExcelConst.REQUIRED));
							flagData.setRegisFlag(false);
							errorCount += 1;
						}
					}

					if (!cellValue.equals("")) {
						Long checkExist = CheckExitsData(cellValue, 6);
						if (checkExist == 0L) {
							errorList.add(this.createItemError("カテゴリ2", rowDataIndex, ExcelConst.NOT_EXIST));
							flagData.setRegisFlag(false);
							errorCount += 1;

						}else {
							flagData.setBusyoCode(checkExist);
						}					
					}
					
					if ((flagData.getActionFlag() != 1 && flagData.getActionFlag() != 0) && flagData.getId() == null) {
						errorList.add(this.createItemError("ID", rowDataIndex, ExcelConst.REQUIRED_FOR_UPDATE));
						flagData.setRegisFlag(false);
						errorCount += 1;

					}	
					flagList.add(flagData);	
				}					
			rowDataIndex++;
		}

		for (ManualImportDomain obj : manualList) {
			if ((obj.getActionFlag() == 0 || obj.getActionFlag() == 1) && obj.getRegisFlag() == true) {
				// dang ky
				importDataMapper.addManualExcel(					
						skillCode, 
						obj.getLang(), 
						obj.getManualName(), 
						obj.getManualUrl(), 
						US.getUserId(), 
						getProgramId()
						);
			}
			else if (obj.getActionFlag() == 2 && obj.getUpdateFlag() == true) {
				// update
				importDataMapper.updateManualExcel(
						skillCode, 					
						obj.getLang(), 
						obj.getManualSeq(),
						obj.getManualName(), 
						obj.getManualUrl(),  
						US.getUserId(), 
						getProgramId()
						);
			}
			else if (obj.getActionFlag() == 3 && obj.getUpdateFlag() == true) {
				// delete
				importDataMapper.removeManualExcel(
						skillCode, 
						obj.getLang(), 
						obj.getManualSeq(),
						US.getUserId(), 
						getProgramId()
						);
			}
		}

		for (FlagImportDomain obj : flagList) {
				if ((obj.getActionFlag() == 1 || obj.getActionFlag() == 0) && obj.getRegisFlag() == true) {
					// regist
					importDataMapper.skillTargetBusyoRegister(
							skillCode, 
							obj.getBusyoCode(), 
							US.getUserId(), 
							getProgramId()
							);
				}
	//			if (obj.getActionFlag() == 2) {
	//				// update
	//			}
				else if (obj.getActionFlag() == 3 && obj.getId() != null) {
					// delete
					importDataMapper.skillTargetBusyoRemove(skillCode, obj.getId());
				}
		} 
		
		importResult.setError(errorCount);
		importResult.setErrorContentList(errorList);

		return importResult;
	}
	
	private boolean checkDataEmpty(SkillImportData skillMasterDataImport) throws IllegalAccessException{
		if(skillMasterDataImport.getSkill().checkNull())
		{
			for(int i = 0; i<  skillMasterDataImport.getManualLists().size(); i++) {
				if(!skillMasterDataImport.getManualLists().get(i).checkNull()) {
					return false;
				}
			}
			
			for(int i = 0; i<  skillMasterDataImport.getBusyoLists().size(); i++) {
				if(!skillMasterDataImport.getBusyoLists().get(i).checkNull()) {
					return false;
				}
			}
		}else {
			return false;
		}
		
		return true;
	}
	
	public ApiResponseDomain<ResponseDomain> processLevelDataExcel(List<LvMasterDataImport> lvMasterDataImport) throws Exception {
		ApiResponseDomain<ResponseDomain> response = new ApiResponseDomain<ResponseDomain>();
		TransactionStatus txStatus = transactionManager.getTransaction(new DefaultTransactionDefinition());
		List<ErrorDataDomain> errorList = new ArrayList<ErrorDataDomain>();
		ResponseDomain importResult = new ResponseDomain();
		List<InsertLevelDomain> listLevel = new ArrayList<InsertLevelDomain>();
		try {
			int errorCount = 0, successCount = 0, rowDataIndex = 2;
			for (int i = 0; i < lvMasterDataImport.size(); i++) {
				InsertLevelDomain rowData = new InsertLevelDomain();
				String levelSeqNo = lvMasterDataImport.get(i).getLevelSeqNo();
				String modelName = lvMasterDataImport.get(i).getModelName();
				String workName = lvMasterDataImport.get(i).getWorkName();
				String level = lvMasterDataImport.get(i).getLevel();
				String requestNumber = lvMasterDataImport.get(i).getRequestNumber();
				String actionFlag = lvMasterDataImport.get(i).getActionFlag();
				if(levelSeqNo.equals("") && modelName.equals("") && workName.equals("")
						&& level.equals("") && requestNumber.equals("") && actionFlag.equals("")) {
						rowDataIndex++;
						continue;
				}
				else {
					// level SeqNo
					//cellValue = lvMasterDataImport.get(i).getLevelSeqNo();
					if (!levelSeqNo.equals("")) {
						rowData.setLevelSeqNo(Integer.parseInt(levelSeqNo));
					}
							
					//actionFlag
					//cellValue = lvMasterDataImport.get(i).getActionFlag();
					if (!actionFlag.equals("")) {
						rowData.setActionFlag(Integer.parseInt(actionFlag));
					}
					
					if(rowData.getActionFlag() == 2 || rowData.getActionFlag() == 3){
						if(rowData.getLevelSeqNo() == 0) {
							errorList.add(this.createItemError("レベル番号", rowDataIndex, ExcelConst.REQUIRED_FOR_UPDATE));
							rowDataIndex++;
							errorCount += 1;							
							continue;
						}
						else {
							Integer delFlag = importLevelMapper.getDELFLG(rowData.getLevelSeqNo());							
							if(delFlag != null && delFlag == 9) {
								errorList.add(this.createItemError("レベル番号", rowDataIndex, ExcelConst.HAS_DELETED));
								rowDataIndex++;
								errorCount += 1;								
								continue;
							}							
						}
					}
					
					if(rowData.getActionFlag() != 3) {
						//model
						//cellValue = lvMasterDataImport.get(i).getModelName();
						if (modelName.equals("")) {
							errorList.add(this.createItemError("機種", rowDataIndex, ExcelConst.REQUIRED));
							errorCount += 1;
							rowData.setFlagError(true);
							// continue;
						} else {
							Long checkExist = CheckExitsData(modelName, 3);
							if (checkExist == 0L) {
								errorList.add(this.createItemError("機種", rowDataIndex, ExcelConst.NOT_EXIST));
								errorCount += 1;
								rowData.setFlagError(true);
								// continue;
							}else {
								rowData.setModelCode(checkExist);
							}
						}
						
						//work
						//cellValue = lvMasterDataImport.get(i).getWorkName();
						if (workName.equals("")) {
							errorList.add(this.createItemError("作業", rowDataIndex, ExcelConst.REQUIRED));
							errorCount += 1;
							rowData.setFlagError(true);
							// continue;
						} else {
							Long checkExist = CheckExitsData(workName, 5);
							if (checkExist == 0L) {
								errorList.add(this.createItemError("作業", rowDataIndex, ExcelConst.NOT_EXIST));
								errorCount += 1;
								rowData.setFlagError(true);
								// continue;
							}else {
								rowData.setWorkCode(checkExist);
							}
							
						}
						
						//level
						//cellValue = lvMasterDataImport.get(i).getLevel();
						if (!Pattern.compile("[0-9]{1,}", Pattern.CASE_INSENSITIVE).matcher(level).matches()) {
							errorList.add(this.createItemError("レベル", rowDataIndex, ExcelConst.NOT_INTEGER));
							errorCount += 1;
							rowData.setFlagError(true);
							// continue;
						} else if (Integer.parseInt(level) > 99 || Integer.parseInt(level) < 0) {
							errorList.add(this.createItemError("レベル", rowDataIndex, ExcelConst.LEVEL_EXCEED));
							errorCount += 1;
							rowData.setFlagError(true);
							// continue;
						} else {
							rowData.setLevelValue(Integer.parseInt(level));
						}
						
						//requestNumber			
						//cellValue = lvMasterDataImport.get(i).getRequestNumber();
						if (!Pattern.compile("[0-9]{1,}", Pattern.CASE_INSENSITIVE).matcher(requestNumber).matches()) {
							errorList.add(this.createItemError("項目の達成数", rowDataIndex, ExcelConst.NOT_INTEGER));
							errorCount += 1;
							rowData.setFlagError(true);
							// continue;
						} else if (Integer.parseInt(requestNumber) > 999 || Integer.parseInt(requestNumber) < 0) {
							errorList.add(this.createItemError("項目の達成数", rowDataIndex, ExcelConst.NUMBER_OF_ACHIEVEMENTS_EXCEED));
							errorCount += 1;
							rowData.setFlagError(true);
							// continue;
						} 
						else{
							if((rowData.getModelCode() == null || rowData.getWorkCode() == null) && rowData.getActionFlag() == 2 ) {
								LevelForUpdateDomain levelDetail = new LevelForUpdateDomain();
								levelDetail = getSequenceForUpdateLevel(rowData.getLevelSeqNo());
								if(rowData.getModelCode() == null) {
									rowData.setModelCode(levelDetail.getModelCode());
								}
								if(rowData.getWorkCode() == null) {
									rowData.setWorkCode(levelDetail.getWorkCode());
								}
							}
							if(rowData.getModelCode() != null && rowData.getWorkCode() != null) {
								Long required = importLevelMapper.checkRequired(rowData.getModelCode(), rowData.getWorkCode());
								if( Integer.parseInt(requestNumber) < required) {
									errorList.add(this.createItemError("項目の達成数", rowDataIndex, ExcelConst.NUMBER_OF_ACHIEVEMENTS_LESS_THAN_NUMBER_REQUIRED));
									errorCount += 1;
									rowData.setFlagError(true);
								}else {
									rowData.setRequestNumber(Integer.parseInt(requestNumber));
								}					
							}
							
						}
					}					
					rowDataIndex++;
					listLevel.add(rowData);
				}
				
			}
			
			for(InsertLevelDomain obj: listLevel) {
				//register
				if((obj.getActionFlag() == 0 || obj.getActionFlag() == 1) && obj.getFlagError() == false) {
					importLevelMapper.insertLevel(
									obj.getModelCode(), 
									obj.getLevelValue(), 
									obj.getWorkCode(), 
									obj.getRequestNumber(), 
									US.getUserId(), 
									getProgramId()
									);
					successCount += 1;
					continue;
				}
				
				//update
				else if(obj.getActionFlag() == 2) {
					importLevelMapper.updateLevel(
								obj.getModelCode(), 
								obj.getLevelValue(), 
								obj.getWorkCode(), 
								obj.getRequestNumber(), 
								US.getUserId(), 
								getProgramId(), 
								obj.getLevelSeqNo());
					successCount += 1;
					continue;
				}
				
				//delete
				else if(obj.getActionFlag() == 3) {
					importLevelMapper.deleteLevel(
							US.getUserId(), 
							getProgramId(), 
							obj.getLevelSeqNo());
					successCount += 1;
					continue;
				}
			}
			importResult.setSuccess(successCount); // number row insert success
			importResult.setError(errorCount); // number row insert error
			importResult.setErrorContentList(errorList); // list error
			response.setResult(importResult);
			// result.setImportResult(importResult);
			 transactionManager.commit(txStatus);		 
			 } catch (Exception e) {
			 transactionManager.rollback(txStatus);
			 	throw e;
			 }
			return response;
	}
	
	public ApiResponseDomain<ResponseDomain> processEvalDataExcel(List<EvalMasterDataImport> evalMasterDataImport) throws Exception {
		ApiResponseDomain<ResponseDomain> response = new ApiResponseDomain<ResponseDomain>();
		TransactionStatus txStatus = transactionManager.getTransaction(new DefaultTransactionDefinition());
		List<ErrorDataDomain> errorList = new ArrayList<ErrorDataDomain>();
		ResponseDomain importResult = new ResponseDomain();
		List<InsertEvaluatorDomain> listEvaluator = new ArrayList<InsertEvaluatorDomain>();
		try {
			
			int errorCount = 0, successCount = 0, rowDataIndex = 2;
			for (int i = 0; i < evalMasterDataImport.size(); i++) {
				InsertEvaluatorDomain rowData = new InsertEvaluatorDomain();
				String evaluatorSeqno = evalMasterDataImport.get(i).getEvaluatorSeqno();
				String evaluatorCode = evalMasterDataImport.get(i).getEvaluatorCode();
				String evaluatorName =  evalMasterDataImport.get(i).getEvaluatorName();
				String bushoName = evalMasterDataImport.get(i).getBushoName();
				String evaluatorOrder = evalMasterDataImport.get(i).getEvaluatorOrder();
				String actionFlag = evalMasterDataImport.get(i).getActionFlag();
				if(evaluatorSeqno.equals("") && evaluatorCode.equals("") && evaluatorName.equals("") && bushoName.equals("")
						&& evaluatorOrder.equals("") && actionFlag.equals("")) {
					rowDataIndex++;
					continue;
				}
				else {
					// evaluator No
					//cellValue = evalMasterDataImport.get(i).getEvaluatorSeqno();
					if (!evaluatorSeqno.equals("")) {
						rowData.setEvaluatorSeqno(Integer.parseInt(evaluatorSeqno));
					}
					
					// actionFlag
					//cellValue = evalMasterDataImport.get(i).getActionFlag();
					if (!actionFlag.equals("")) {
						rowData.setActionFlag(Integer.parseInt(actionFlag));
					}
					
					if(rowData.getActionFlag() == 2 || rowData.getActionFlag() == 3) {
						if(rowData.getEvaluatorSeqno() == 0) {
							errorList.add(this.createItemError("評価者管理番号", rowDataIndex, ExcelConst.REQUIRED_FOR_UPDATE));
							//rowData.setFlagError(true);
							rowDataIndex++;
							errorCount += 1;							
							continue;
						}else {
							Integer EvalutorCode = importEvaluatorMapper.checkNullEvaluator(rowData.getEvaluatorSeqno());
							if(EvalutorCode == null) {
								errorList.add(this.createItemError("評価者管理番号", rowDataIndex, ExcelConst.HAS_DELETED));								
								rowDataIndex++;
								errorCount += 1;
								continue;
							}
						}
					}
					
					if(rowData.getActionFlag() != 3) {
						// evaluator number					
						//cellValue = evalMasterDataImport.get(i).getEvaluatorCode();
						// evaluator name
						//String cellValue1 = evalMasterDataImport.get(i).getEvaluatorName();
						if (!evaluatorCode.equals("")) {
							String temp = checkSkillOption.getEmployeeByCode(evaluatorCode);
							if (temp == null || temp.isEmpty()) {
								errorList.add(this.createItemError("社員番号", rowDataIndex, ExcelConst.NOT_EXIST));
								errorCount += 1;
								rowData.setFlagError(true);
								// continue;
							}else {
								rowData.setEvaluatorCode(temp);
							}
						}				
//						else if(!cellValue1.equals("")) {
//							String temp = checkSkillOption.getEmployee(cellValue1);
//							if (temp == null || temp.isEmpty()) {
//								errorList.add(this.createItemError("遉ｾ蜩｡蜷�", rowDataIndex, ExcelConst.NOT_EXIST));
//								errorCount += 1;
//								rowData.setFlagError(true);
//								// continue;
//							}else {
//								rowData.setEvaluatorCode(temp);
//							}
//						}
						else {
							errorList.add(this.createItemError("社員", rowDataIndex, ExcelConst.REQUIRED));
							rowData.setFlagError(true);
							errorCount += 1;
						}
						
						// busyo name
						//cellValue = evalMasterDataImport.get(i).getBushoName();
						if (bushoName.equals("")) {
							errorList.add(this.createItemError("カテゴリ2", rowDataIndex, ExcelConst.REQUIRED));
							rowData.setFlagError(true);
							errorCount += 1;
						}else {
							Long checkExist = CheckExitsData(bushoName, 6);
							
							if (checkExist == 0L) {
								errorList.add(this.createItemError("カテゴリ2", rowDataIndex, ExcelConst.NOT_EXIST));
								errorCount += 1;
								rowData.setFlagError(true);
								// continue;
							}else {
								rowData.setBusyoCode(checkExist);
							}
							
						}
						
						//display order				
						//cellValue = evalMasterDataImport.get(i).getEvaluatorOrder();
						if(!evaluatorOrder.equals("")) {
							if (!Pattern.compile("[0-9]{1,}", Pattern.CASE_INSENSITIVE).matcher(evaluatorOrder).matches()) {
								errorList.add(this.createItemError("表示順", rowDataIndex, ExcelConst.NOT_INTEGER));
								rowData.setFlagError(true);
								//rowData.setRegisFlag(false);
								errorCount += 1;
								// continue;
							} else if (Integer.parseInt(evaluatorOrder) > 9999 || Integer.parseInt(evaluatorOrder) < 0) {
								errorList.add(this.createItemError("表示順", rowDataIndex, ExcelConst.ODR_EXCEED));
								//rowData.setRegisFlag(false);
								rowData.setFlagError(true);
								errorCount += 1;
								// continue;
							} else {
								rowData.setEvaluatorOrder(Integer.parseInt(evaluatorOrder));
							}
						}
									
						if((rowData.getEvaluatorCode() == null || rowData.getBusyoCode() == null) && rowData.getActionFlag() == 2) {		
							EvaluatorForUpdateDomain evaluatorDetail = new EvaluatorForUpdateDomain();
							evaluatorDetail = getSequenceForUpdateEvaluator(rowData.getEvaluatorSeqno());
							if(rowData.getEvaluatorCode() == null) {
								rowData.setEvaluatorCode(evaluatorDetail.getEvaluatorCode());
							}
							if(rowData.getBusyoCode() == null) {
								rowData.setBusyoCode(evaluatorDetail.getBusyoCode());
							}
						}										
					}
					rowDataIndex++;
					listEvaluator.add(rowData);
				}
			}
			
			for(InsertEvaluatorDomain obj: listEvaluator) {
				// register
				if((obj.getActionFlag() == 0 || obj.getActionFlag() == 1) && obj.getFlagError() == false) {
					importEvaluatorMapper.insertEvaluator(
							obj.getEvaluatorCode(),
							obj.getBusyoCode(), 
							obj.getEvaluatorOrder(), 
							US.getUserId(), 
							getProgramId()
							);
					successCount += 1;
					continue;
				}
				else if(obj.getActionFlag() == 2) {
					//update
					importEvaluatorMapper.updateEvaluator(
						   obj.getEvaluatorSeqno(), 
						   obj.getEvaluatorCode(), 
						   obj.getBusyoCode(), 
						   obj.getEvaluatorOrder(),
							US.getUserId(), 
							getProgramId()
							);
					successCount += 1;
					continue;
				}
				else if(obj.getActionFlag() == 3) {
					//delete
					importEvaluatorMapper.deleteEvaluator(obj.getEvaluatorSeqno());
					successCount += 1;
					continue;
				}
			}
			importResult.setSuccess(successCount); // number row insert success
			importResult.setError(errorCount); // number row insert error
			importResult.setErrorContentList(errorList); // list error
			response.setResult(importResult);
			 transactionManager.commit(txStatus);
		} catch (Exception e) {
			transactionManager.rollback(txStatus);
			throw e;
		}
		return response;						
	}
	
	public ApiResponseDomain<ResponseDomain> processEmpDataExcel(List<EmpMasterDataDomain> empMasterDataImport) throws Exception {
		ApiResponseDomain<ResponseDomain> response = new ApiResponseDomain<ResponseDomain>();
		TransactionStatus txStatus = transactionManager.getTransaction(new DefaultTransactionDefinition());
		List<ErrorDataDomain> errorList = new ArrayList<ErrorDataDomain>();
		ResponseDomain importResult = new ResponseDomain();
		List<InsertInsiderEmployeeeDomain> listInsider = new ArrayList<InsertInsiderEmployeeeDomain>();
		try {
			int errorCount = 0, successCount = 0, rowDataIndex = 2;
			for (int i = 0 ; i < empMasterDataImport.size() ; i++) {
				InsertInsiderEmployeeeDomain rowData = new InsertInsiderEmployeeeDomain();
				
				String employeeSeqno = empMasterDataImport.get(i).getEmployeeSeqno();
				String busyoNoA = empMasterDataImport.get(i).getBusyoNoA();
				String actionFlag = empMasterDataImport.get(i).getActionFlag();
				String busyoNoB = empMasterDataImport.get(i).getBusyoNoB();
				String employeeCode = empMasterDataImport.get(i).getEmployeeCode();
				String employeeName =  empMasterDataImport.get(i).getEmployeeName();
				
				if(employeeSeqno.equals("") && busyoNoA.equals("") && actionFlag.equals("") 
						&& busyoNoB.equals("") && employeeCode.equals("") && employeeName.equals("") ) {
					rowDataIndex++;
					continue;
				}
				else {
					// employee sequence
					//cellValue = empMasterDataImport.get(i).getEmployeeSeqno();
					if (!employeeSeqno.equals("")) {
						rowData.setEmployeeSeqno(Integer.parseInt(employeeSeqno));
					}
					
					//action flag
					//cellValue = empMasterDataImport.get(i).getActionFlag();
					if (!actionFlag.equals("")) {
						rowData.setActionFlag(Integer.parseInt(actionFlag));
					}
					
					if(rowData.getActionFlag() == 2 || rowData.getActionFlag() ==3 ) {
						if(rowData.getEmployeeSeqno() == 0) {
							errorList.add(this.createItemError("社員管理番号", rowDataIndex, ExcelConst.REQUIRED_FOR_UPDATE));
							//rowData.setFlagError(true);
							rowDataIndex++;
							errorCount += 1;							
							continue;
						}else {
							Integer EmpCode = importInsiderEmployeeMapper.checkNullEmployee(rowData.getEmployeeSeqno());
							if(EmpCode == null) {
								errorList.add(this.createItemError("社員管理番号", rowDataIndex, ExcelConst.HAS_DELETED));
								rowDataIndex++;
								errorCount += 1;																
								continue;
							}
						}
						
					}
					
					if(rowData.getActionFlag() != 3) {					
						// base/employee
						//cellValue = empMasterDataImport.get(i).getBusyoNoA();
						if (busyoNoA.equals("")) {
							errorList.add(this.createItemError("カテゴリ2", rowDataIndex, ExcelConst.REQUIRED));
							rowData.setFlagError(true);
							errorCount += 1;
						}else {
							Long checkExist = CheckExitsData(busyoNoA, 6);
							if (checkExist == 0L) {
								errorList.add(this.createItemError("カテゴリ2", rowDataIndex, ExcelConst.NOT_EXIST));
								errorCount += 1;
								rowData.setFlagError(true);
								// continue;
							}else {
								rowData.setBusyoNoA(checkExist);
							}
							
						}
						
						// base/employee 1
						//cellValue = empMasterDataImport.get(i).getBusyoNoB();
						if (!busyoNoB.equals("")) {
							Long checkExist = CheckExitsData(busyoNoB, 6);
							if (checkExist == 0L) {
								errorList.add(this.createItemError("カテゴリ3", rowDataIndex, ExcelConst.NOT_EXIST));
								errorCount += 1;
								//rowData.setFlagError(true);
								// continue;
							}else {
								rowData.setBusyoNoB(checkExist);
							}
						}
						
						
						// employee number					
						//cellValue = empMasterDataImport.get(i).getEmployeeCode();
						if(employeeCode.equals("")) {
							errorList.add(this.createItemError("カテゴリ3", rowDataIndex, ExcelConst.NOT_EXIST));
							errorCount += 1;
							rowData.setFlagError(true);
						}
						else if (!employeeCode.equals("")) {
							Integer res = checkSkillOption.checkExistEmployeeCode(employeeCode);
							if(res != 0) {
								Integer res1 = checkSkillOption.checkRegistedEmployeeCode(employeeCode);
								if(rowData.getActionFlag() == 2) {
									String temp = checkSkillOption.getSyain(rowData.getEmployeeSeqno());
									if(temp != null && !temp.equals(employeeCode) && res1 != 0) {
										errorList.add(this.createItemError("社員番号", rowDataIndex, ExcelConst.HAS_REGISTER));
										errorCount += 1;
										rowDataIndex++;
										continue;
									}
								}
								else if(res1 != 0){
									errorList.add(this.createItemError("社員番号", rowDataIndex, ExcelConst.HAS_REGISTER));
									errorCount += 1;
									rowData.setFlagError(true);
								}
								
								rowData.setEmployeeCode(employeeCode);
							}
							else {
								errorList.add(this.createItemError("社員番号", rowDataIndex, ExcelConst.NOT_EXIST));
								rowData.setFlagError(true);
								errorCount += 1;
							}						
						}				
//						else {
//							// employee name
//							cellValue = empMasterDataImport.get(i).getEmployeeName();
//							if (cellValue.equals("")) {
//								errorList.add(this.createItemError("遉ｾ蜩｡蜷�", rowDataIndex, ExcelConst.REQUIRED));
//								rowData.setFlagError(true);
//								errorCount += 1;
//							}else {					
//								String str = checkSkillOption.getEmployeeCode(cellValue);
//								//String res="";
//								if (str != null) {
//									String employCode = str.replaceFirst("(?:C)+", "");
//									Integer res1 = checkSkillOption.checkRegistedEmployeeCode(employCode);
//									if(rowData.getActionFlag() == 2) {
//										String temp = checkSkillOption.getSyain(rowData.getEmployeeSeqno());
//										if(temp != null && !temp.equals(employCode) && res1 != 0) {
//											errorList.add(this.createItemError("遉ｾ蜩｡蜷�", rowDataIndex, ExcelConst.HAS_REGISTER));
//											errorCount += 1;
//											rowDataIndex++;
//											continue;
//										}
//									}
//									else if(res1 != 0){
//										errorList.add(this.createItemError("遉ｾ蜩｡蜷�", rowDataIndex, ExcelConst.HAS_REGISTER));
//										errorCount += 1;
//										rowData.setFlagError(true);
//									}
//									
//									rowData.setEmployeeCode(employCode);
//								}
//								else {								
//									errorList.add(this.createItemError("遉ｾ蜩｡蜷�", rowDataIndex, ExcelConst.NOT_EXIST));
//									errorCount += 1;
//									rowData.setFlagError(true);
//								}
//							}	
//						}
						
						if((rowData.getEmployeeCode() == null || rowData.getBusyoNoA() == null) && rowData.getActionFlag() == 2) {
							InsiderEmployeeForUpdateDomain insiderEmployeeDetail = new InsiderEmployeeForUpdateDomain();
							insiderEmployeeDetail = getSequenceForUpdateInsiderEmployee(rowData.getEmployeeSeqno());
							if(rowData.getEmployeeCode() == null) {
								rowData.setEmployeeCode(insiderEmployeeDetail.getEmployeeCode());
							}
							if(rowData.getBusyoNoA() == null) {
								rowData.setBusyoNoA(insiderEmployeeDetail.getBusyoNoA());
							}
						}										
					}
					rowDataIndex++;
					listInsider.add(rowData);
				}
				
				
			}
			
			for(InsertInsiderEmployeeeDomain obj: listInsider) {
				if((obj.getActionFlag() == 0 || obj.getActionFlag() == 1) && obj.getFlagError() == false) {
					// register
					importInsiderEmployeeMapper.insertInsiderEmployee(
							obj.getEmployeeCode(), 
							obj.getBusyoNoA(), 
							obj.getBusyoNoB(), 
							US.getUserId(), 
							getProgramId()
							);			
					successCount += 1;
					continue;
				}
				else if(obj.getActionFlag() == 2) {
					//update
					importInsiderEmployeeMapper.updateInsiderEmployee(
							obj.getEmployeeSeqno(), 
							obj.getEmployeeCode(), 
							obj.getBusyoNoA(), 
							obj.getBusyoNoB(), 
							US.getUserId(), 
							getProgramId()
							);					
					successCount += 1;
					continue;
				}
				else if(obj.getActionFlag() == 3) {
					//delete
					importInsiderEmployeeMapper.deleteInsiderEmployee(obj.getEmployeeSeqno());
					successCount += 1;
					continue;
				}			
			}
			importResult.setSuccess(successCount); // number row insert success
			importResult.setError(errorCount); // number row insert error
			importResult.setErrorContentList(errorList); // list error
			response.setResult(importResult);
			transactionManager.commit(txStatus);
		}
		catch (Exception e) {
			transactionManager.rollback(txStatus);
			throw e;
		}
		return response;
	}
	
	public ApiResponseDomain<ResponseDomain> processPartnerDataExcel(List<PartnerMasterDataDomain> partnerMasterDataImport) throws Exception {
		ApiResponseDomain<ResponseDomain> response = new ApiResponseDomain<ResponseDomain>();
		TransactionStatus txStatus = transactionManager.getTransaction(new DefaultTransactionDefinition());
		List<ErrorDataDomain> errorList = new ArrayList<ErrorDataDomain>();
		ResponseDomain importResult = new ResponseDomain();
		List<InsertPartnerEmployeeDomain> listPartner = new ArrayList<InsertPartnerEmployeeDomain>();
		try {
			int errorCount = 0, successCount = 0, rowDataIndex = 2;
			for (int i = 0 ; i < partnerMasterDataImport.size(); i++) {
				
				InsertPartnerEmployeeDomain rowData = new InsertPartnerEmployeeDomain();
				
				String employeeCode = partnerMasterDataImport.get(i).getEmployeeCode();
				String employeeName = partnerMasterDataImport.get(i).getEmployeeName();
				String busyoNoA = partnerMasterDataImport.get(i).getBusyoNoA();
				String actionFlag = partnerMasterDataImport.get(i).getActionFlag();
				String busyoNoB = partnerMasterDataImport.get(i).getBusyoNoB();
				
				if(employeeCode.equals("") && employeeName.equals("") && busyoNoA.equals("") && actionFlag.equals("") && busyoNoB.equals("")) {
					rowDataIndex++;
					continue;
				}else {
					// employee sequence
					//cellValue = partnerMasterDataImport.get(i).getEmployeeCode();
					if (!employeeCode.equals("")) {
						rowData.setEmployeeCode(employeeCode);
					}
								
					//action flag
					//cellValue = partnerMasterDataImport.get(i).getActionFlag();
					if (!actionFlag.equals("")) {
						rowData.setActionFlag(Integer.parseInt(actionFlag));
					}
					
					if(rowData.getActionFlag() == 2 || rowData.getActionFlag() == 3) {
						if(rowData.getEmployeeCode() == null) {
							errorList.add(this.createItemError("社員管理番号", rowDataIndex, ExcelConst.REQUIRED_FOR_UPDATE));
							//rowData.setFlagError(true);
							rowDataIndex++;
							errorCount += 1;							
							continue;
						}
						else {
							String EmpCode = insertPartnerEmployeeMapper.checkNullEmployee(rowData.getEmployeeCode());
							if(EmpCode == null) {
								errorList.add(this.createItemError("社員管理番号", rowDataIndex, ExcelConst.HAS_DELETED));
								rowDataIndex++;
								errorCount += 1;								
								continue;
							}
						}
						
					}
					
					if(rowData.getActionFlag() != 3) {					
						// base/employee
						//cellValue = partnerMasterDataImport.get(i).getBusyoNoA();
						if (busyoNoA.equals("")) {
							errorList.add(this.createItemError("カテゴリ2", rowDataIndex, ExcelConst.REQUIRED));
							rowData.setFlagError(true);
							errorCount += 1;
						}else {
							Long checkExist = CheckExitsData(busyoNoA, 6);
							if (checkExist == 0L) {
								errorList.add(this.createItemError("カテゴリ2", rowDataIndex, ExcelConst.NOT_EXIST));
								errorCount += 1;
								rowData.setFlagError(true);
								// continue;
							}else {
								rowData.setBusyoNoA(checkExist);
							}
							
						}
						
						// base/employee 2
						//cellValue = partnerMasterDataImport.get(i).getBusyoNoB();
						if (!busyoNoB.equals("")) {
							Long checkExist = CheckExitsData(busyoNoB, 6);
							if (checkExist == 0L) {
								errorList.add(this.createItemError("カテゴリ3", rowDataIndex, ExcelConst.NOT_EXIST));
								errorCount += 1;
								rowData.setFlagError(true);
								// continue;
							}else {
								rowData.setBusyoNoB(checkExist);
							}						
						}
						
						//employeeName			
						//cellValue = partnerMasterDataImport.get(i).getEmployeeName();
						if (employeeName.equals("")) {
							errorList.add(this.createItemError("社員名", rowDataIndex, ExcelConst.REQUIRED));
							rowData.setFlagError(true);
							errorCount += 1;
						}		
						else {
							rowData.setEmployeeName(employeeName);
						}
					}
					rowDataIndex++;
					listPartner.add(rowData);
				}
				
				
			}
			for(InsertPartnerEmployeeDomain obj: listPartner) {
				if((obj.getActionFlag() == 0 || obj.getActionFlag() == 1) && obj.getFlagError() == false){
					//register
					insertPartnerEmployeeMapper.insertPartnerEmployee(
							obj.getEmployeeName(), 
							obj.getBusyoNoA(), 
							obj.getBusyoNoB(), 
							US.getUserId(), 
							getProgramId()
							);
					successCount += 1;
					continue;
				}
				else if(obj.getActionFlag() == 2) {
					//update
					insertPartnerEmployeeMapper.updatePartnerEmployee(
							obj.getEmployeeName(), 
							obj.getBusyoNoA(), 
							obj.getBusyoNoB(), 
							US.getUserId(), 
							getProgramId(), 
							obj.getEmployeeCode()
							);
					successCount += 1;
					continue;
				}
				else if(obj.getActionFlag() == 3) {
					insertPartnerEmployeeMapper.deletePartnerEmployee(obj.getEmployeeCode());
					successCount += 1;
					continue;
				}
			}
						
			importResult.setSuccess(successCount); // number row insert success
			importResult.setError(errorCount); // number row insert error
			importResult.setErrorContentList(errorList); // list error
			response.setResult(importResult);
			transactionManager.commit(txStatus);
		}
		catch (Exception e) {
			transactionManager.rollback(txStatus);
			throw e;
		}
		return response;		
	}
	
	public ApiResponseDomain<ResponseDomain> processBusyoDataExcel(List<BusyoMasterDataDomain> busyoMasterDataImport) throws Exception {
		ApiResponseDomain<ResponseDomain> response = new ApiResponseDomain<ResponseDomain>();
		TransactionStatus txStatus = transactionManager.getTransaction(new DefaultTransactionDefinition());
		List<ErrorDataDomain> errorList = new ArrayList<ErrorDataDomain>();
		ResponseDomain importResult = new ResponseDomain();
		List<InsertBusyoDomain> listbusyo = new ArrayList<InsertBusyoDomain>();
		try {
			
			int errorCount = 0, successCount = 0, rowDataIndex = 2;
			for (int i = 0 ;i < busyoMasterDataImport.size(); i++) {
				InsertBusyoDomain rowData = new InsertBusyoDomain();
				String busyoNo = busyoMasterDataImport.get(i).getBusyoNo();
				String actionFlag = busyoMasterDataImport.get(i).getActionFlag();
				String odr = busyoMasterDataImport.get(i).getOdr();
				String departmentName = busyoMasterDataImport.get(i).getDepartmentName();
				String officeName = busyoMasterDataImport.get(i).getOfficeName();
				String nameJa = busyoMasterDataImport.get(i).getNameJa();
				String nameEn = busyoMasterDataImport.get(i).getNameEn();
				String nameZh = busyoMasterDataImport.get(i).getNameZh();
				String nameZw = busyoMasterDataImport.get(i).getNameZw();
				if(busyoNo.equals("") && actionFlag.equals("") && odr.equals("") && departmentName.equals("") && officeName.equals("")
						&& nameJa.equals("") && nameEn.equals("") && nameZh.equals("") && nameZw.equals("")) {
					rowDataIndex++;
					continue;
				}else {
					// busyo number
					//cellValue = busyoMasterDataImport.get(i).getBusyoNo();
					if (!busyoNo.equals("")) {				
						rowData.setBusyoNo(Long.parseLong(busyoNo));
					}		
					//action flag
					//cellValue = busyoMasterDataImport.get(i).getActionFlag();
					if (!actionFlag.equals("")) {
						rowData.setActionFlag(Integer.parseInt(actionFlag));
					}
					
					if(rowData.getActionFlag() == 2 || rowData.getActionFlag() == 3) {
						if(rowData.getBusyoNo() == null) {
							errorList.add(this.createItemError("拠点/部署NO", rowDataIndex, ExcelConst.REQUIRED_FOR_UPDATE));
							errorCount += 1;
							rowDataIndex++;
							continue;
						}
						else{
							Integer delFlag = importBusyoMapper.getDELFLG(rowData.getBusyoNo());
							if(delFlag != null && delFlag == 9) {
								errorList.add(this.createItemError("拠点/部署NO", rowDataIndex, ExcelConst.HAS_DELETED));
								errorCount += 1;
								rowDataIndex++;
								continue;
							}
						}
					}
					
					if(rowData.getActionFlag() != 3) {
						//display order
						//cellValue = busyoMasterDataImport.get(i).getOdr();
						if(!odr.equals("")) {
							if (!Pattern.compile("[0-9]{1,}", Pattern.CASE_INSENSITIVE).matcher(odr).matches()) {
								errorList.add(this.createItemError("表示順", rowDataIndex, ExcelConst.NOT_INTEGER));
								rowData.setFlagError(true);
								//rowData.setFlagError(true);
								errorCount += 1;
								// continue;
							} else if (Integer.parseInt(odr) > 9999 || Integer.parseInt(odr) < 0) {
								errorList.add(this.createItemError("表示順", rowDataIndex, ExcelConst.ODR_EXCEED));
								rowData.setFlagError(true);
								//rowData.setFlagError(true);
								errorCount += 1;
								// continue;
							} else {
								rowData.setOdr(Integer.parseInt(odr));
							}
						}
						
						// department code		
						//cellValue = busyoMasterDataImport.get(i).getDepartmentName();
						if (!departmentName.equals("")) {
//							Long checkExist = CheckExitsData(cellValue, 8);
							String res = checkSkillOption.getDepartment(departmentName);
							if (res == null || res.isEmpty()) {
								errorList.add(this.createItemError("部門", rowDataIndex, ExcelConst.NOT_EXIST));
								rowData.setFlagError(true);
								errorCount += 1;
								// continue;
							}else {
								rowData.setDepartmentCode(res);
							}						
						}
						
						//office					
						//cellValue = busyoMasterDataImport.get(i).getOfficeName();		
						if(officeName.equals("")) {
							errorList.add(this.createItemError("CS事業所", rowDataIndex, ExcelConst.REQUIRED));
							rowData.setFlagError(true);
							errorCount += 1;
						}
						else {
							String res = checkSkillOption.getOffice(officeName);
							if(res != null) {
								rowData.setOfficeId(res);
							}
							else {
								errorList.add(this.createItemError("CS事業所", rowDataIndex, ExcelConst.NOT_EXIST));
								rowData.setFlagError(true);
								errorCount += 1;
							}
						}		
						
						//name JA
						//cellValue = busyoMasterDataImport.get(i).getNameJa();
						if(nameJa.equals("")) {
							errorList.add(this.createItemError("NameJA", rowDataIndex, ExcelConst.REQUIRED));
							rowData.setFlagError(true);
							errorCount += 1;
						}
						else {
							rowData.setNameJa(nameJa);
						}
						
						//name EN
						//cellValue = busyoMasterDataImport.get(i).getNameEn();
						if(nameEn.equals("")) {
							errorList.add(this.createItemError("NameEN", rowDataIndex, ExcelConst.REQUIRED));
							rowData.setFlagError(true);
							errorCount += 1;
						}
						else {
							rowData.setNameEn(nameEn);
						}
						
						//name ZH
						//cellValue = busyoMasterDataImport.get(i).getNameZh();
						if(nameZh.equals("")) {
							errorList.add(this.createItemError("NameZH", rowDataIndex, ExcelConst.REQUIRED));
							rowData.setFlagError(true);
							errorCount += 1;
						}else {
							rowData.setNameZh(nameZh);
						}
						
						//name_ZW
						//cellValue = busyoMasterDataImport.get(i).getNameZw();
						if(nameZw.equals("")) {
							errorList.add(this.createItemError("NameZW", rowDataIndex, ExcelConst.REQUIRED));
							rowData.setFlagError(true);
							errorCount += 1;
						}else {
							rowData.setNameZw(nameZw);
						}
						
					}
					rowDataIndex++;
					listbusyo.add(rowData);
				}
				
				
				
			}
			
			for(InsertBusyoDomain obj: listbusyo) {
				if((obj.getActionFlag() == 0 || obj.getActionFlag() == 1) && obj.getFlagError() == false) {
					importBusyoMapper.insertBusyo(
							obj.getDepartmentCode() == null ? "" : obj.getDepartmentCode(), 
							obj.getOfficeId(), 							
							obj.getOdr() == null ? 0 : obj.getOdr().intValue(), 
							obj.getNameJa(),
							obj.getNameEn(), 
							obj.getNameZh(), 
							obj.getNameZw(), 
							US.getUserId(), 
							getProgramId()
							);				
					successCount += 1;
					continue;
				}
				else if(obj.getActionFlag() == 2) {
					importBusyoMapper.updateBusyo(
							obj.getDepartmentCode(), 
							obj.getOfficeId(), 
							obj.getOdr(),
							obj.getNameJa(), 
							obj.getNameEn(), 
							obj.getNameZh(), 
							obj.getNameZw(), 
							US.getUserId(), 
							getProgramId(), 
							obj.getBusyoNo()
					);				
					successCount += 1;
					continue;
				}
				else if(obj.getActionFlag() == 3) {
					importBusyoMapper.deleteBusyo(	US.getUserId(), getProgramId(), obj.getBusyoNo());
					successCount += 1;
					continue;
				}
			}
			
			importResult.setSuccess(successCount); // number row insert success
			importResult.setError(errorCount); // number row insert error
			importResult.setErrorContentList(errorList); // list error
			response.setResult(importResult);
			transactionManager.commit(txStatus);
			}
			catch (Exception e) {
				transactionManager.rollback(txStatus);
				throw e;
			}
			return response;	
		}
	
	@Autowired
	LcDialogMapper lcMapper;
	
	@Autowired
	private ColumnMapper columnMapper;
	
	public ApiResponseDomain<ResponseDomain> processColumnDataExcel(List<ColumnMasterDataDomain> columnMasterDataImport) throws Exception {
		ApiResponseDomain<ResponseDomain> response = new ApiResponseDomain<ResponseDomain>();
		TransactionStatus txStatus = transactionManager.getTransaction(new DefaultTransactionDefinition());
		List<ErrorDataDomain> errorList = new ArrayList<ErrorDataDomain>();
		ResponseDomain importResult = new ResponseDomain();
		List<InsertColumnParamDomain> listColumn = new ArrayList<InsertColumnParamDomain>();
		try {
			int errorCount = 0, successCount = 0, rowDataIndex = 2;
			for (int i = 0; i < columnMasterDataImport.size() ; i++) {
				InsertColumnParamDomain rowData = new InsertColumnParamDomain();
				String columnMaster =  columnMasterDataImport.get(i).getColumnMaster();
				String actionFlag = columnMasterDataImport.get(i).getActionFlag();
				String masterCode = columnMasterDataImport.get(i).getMasterCode();
				String odr = columnMasterDataImport.get(i).getOdr();
				String nameJa = columnMasterDataImport.get(i).getNameJa();
				String nameEn = columnMasterDataImport.get(i).getNameEn();
				String nameZh = columnMasterDataImport.get(i).getNameZh();
				String nameZw = columnMasterDataImport.get(i).getNameZw();
				String lcName = columnMasterDataImport.get(i).getLcName();
				String businessNo = columnMasterDataImport.get(i).getBusinessNo();
				if(columnMaster.equals("") && actionFlag.equals("") && masterCode.equals("") && odr.equals("") 
						&& nameJa.equals("") && nameEn.equals("") && nameZh.equals("") && nameZw.equals("")
						&& (lcName == null || lcName.equals("")) && (businessNo == null || businessNo.equals(""))
				) {
					rowDataIndex++;
					continue;
				} else {
					//action flag
					if (!actionFlag.equals("")) {				
						rowData.setActionFlag(Integer.parseInt(actionFlag));
					}
					
					// column name
					if(columnMaster.equals("")){
						errorList.add(this.createItemError("カラムマスタ", rowDataIndex, ExcelConst.REQUIRED_FOR_UPDATE));
						errorCount += 1;
						rowDataIndex++;
						continue;
					} else if(CheckColumn(columnMaster) == false) {
						errorList.add(this.createItemError("カラムマスタ", rowDataIndex, ExcelConst.NOT_EXIST));
						errorCount += 1;
						rowDataIndex++;
						continue;
					} else {
						rowData.setColumnName(columnMaster);
					}
					
					// master Code
					if(!masterCode.equals("")) {
						rowData.setColumnCode(masterCode);
					}
					
					if(rowData.getActionFlag() == 2 || rowData.getActionFlag() == 3) {
						if(rowData.getColumnCode() == null) {
							errorList.add(this.createItemError("マスタコード", rowDataIndex, ExcelConst.REQUIRED_FOR_UPDATE));
							rowDataIndex++;
							errorCount += 1;
							continue;
						} else{
							Integer delFlag = getDelFlag(rowData.getColumnName(), rowData.getColumnCode());
							if(delFlag != null && delFlag == 9) {
								errorList.add(this.createItemError("マスタコード", rowDataIndex, ExcelConst.HAS_DELETED));
								rowDataIndex++;
								errorCount += 1;
								continue;
							}
						}
					}
					
					if(rowData.getActionFlag() != 3) {
						//display order
						//cellValue = columnMasterDataImport.get(i).getOdr();
						if(!odr.equals("")) {
							if (!Pattern.compile("[0-9]{1,}", Pattern.CASE_INSENSITIVE).matcher(odr).matches()) {
								errorList.add(this.createItemError("表示順", rowDataIndex, ExcelConst.NOT_INTEGER));
								rowData.setFlagError(true);
								//rowData.setFlagError(true);
								errorCount += 1;
								// continue;
							} else if (Integer.parseInt(odr) > 9999 || Integer.parseInt(odr) < 0) {
								errorList.add(this.createItemError("表示順", rowDataIndex, ExcelConst.ODR_EXCEED));
								rowData.setFlagError(true);
								//rowData.setFlagError(true);
								errorCount += 1;
								// continue;
							} else {
								rowData.setOdr(Integer.parseInt(odr));
							}
						}
											
						//name JA
						//cellValue = columnMasterDataImport.get(i).getNameJa();
						if(nameJa.equals("")) {
							errorList.add(this.createItemError("NameJA", rowDataIndex, ExcelConst.REQUIRED));
							rowData.setFlagError(true);
							errorCount += 1;
						} else if(nameJa.length() > 300) {
							errorList.add(this.createItemError("NameJA", rowDataIndex, ExcelConst.EXCEDD_LENGTH));
							ErrorDataDomain error = errorList.get(errorList.size() - 1);
							error.setExtraText("300");
							rowData.setFlagError(true);
							errorCount += 1;
						} else {
							rowData.setNameJa(nameJa);
						}
						
						//name EN
						//cellValue = columnMasterDataImport.get(i).getNameEn();
						if(nameEn.equals("")) {
							errorList.add(this.createItemError("NameEN", rowDataIndex, ExcelConst.REQUIRED));
							rowData.setFlagError(true);
							errorCount += 1;
						}else if(!nameEn.equals("") && nameEn.length() > 300) {
							errorList.add(this.createItemError("NameEN", rowDataIndex, ExcelConst.EXCEDD_LENGTH));
							ErrorDataDomain error = errorList.get(errorList.size() - 1);
							error.setExtraText("300");
							rowData.setFlagError(true);
							errorCount += 1;
						}
						else {
							rowData.setNameEn(nameEn);
						}
						//name ZH
						//cellValue = columnMasterDataImport.get(i).getNameZh();
						if(nameZh.equals("")) {
							errorList.add(this.createItemError("NameZH", rowDataIndex, ExcelConst.REQUIRED));
							rowData.setFlagError(true);
							errorCount += 1;
						}else if(!nameZh.equals("") && nameZh.length() > 300) {
							errorList.add(this.createItemError("NameZH", rowDataIndex, ExcelConst.EXCEDD_LENGTH));
							ErrorDataDomain error = errorList.get(errorList.size() - 1);
							error.setExtraText("300");
							rowData.setFlagError(true);
							errorCount += 1;
						} 
						else {
							rowData.setNameZh(nameZh);
						}
						//name_ZW
						//cellValue = columnMasterDataImport.get(i).getNameZw();
						if(nameZw.equals("")) {
							errorList.add(this.createItemError("NameZW", rowDataIndex, ExcelConst.REQUIRED));
							rowData.setFlagError(true);
							errorCount += 1;
						}else if(!nameZw.equals("") && nameZw.length() > 300) {
							errorList.add(this.createItemError("NameZW", rowDataIndex, ExcelConst.EXCEDD_LENGTH));
							ErrorDataDomain error = errorList.get(errorList.size() - 1);
							error.setExtraText("300");
							rowData.setFlagError(true);
							errorCount += 1;
						}
						else {
							rowData.setNameZw(nameZw);
						}
						
						if(columnMaster.equals("機種")) {
							if(lcName == null || lcName.equals("")){
								errorList.add(this.createItemError("L/C", rowDataIndex, ExcelConst.REQUIRED_FOR_UPDATE));
								rowData.setFlagError(true);
								rowData.setFlagLCError(true);
								errorCount += 1;
							}else {
								rowData.setLcName(lcName);
								List<LcKikaiDomain> a = new ArrayList<LcKikaiDomain>();
								String[] lcNameSplit = lcName.replaceAll("、", ",").split(",");
								Set<String> temp = new LinkedHashSet<String>(Arrays.asList(lcNameSplit));
								lcNameSplit = temp.toArray( new String[temp.size()]);
								List<String> errorLC = new ArrayList<String>();
								List<String> addLc = new ArrayList<String>();
								for(int j = 0 ; j < lcNameSplit.length ; j++) {
									List<LcKikaiDomain> lC = lcMapper.getLCs2(lcNameSplit[j]);
									if(lC != null && lC.size() > 0) {
										LcKikaiDomain item = lC.get(0);
										if(!addLc.contains(item.getLcCd())) {
											a.add(item);
											addLc.add(item.getLcCd());
										}
									}else {
										errorLC.add(lcNameSplit[j]);
									}
								}
								if(errorLC.size() > 0) {
									errorList.add(this.createItemError(String.join("、", errorLC)+"のL/C", rowDataIndex, ExcelConst.NOT_EXIST));
									rowData.setFlagError(true);
									rowData.setFlagLCError(true);
									errorCount += 1;
								}else {
									rowData.setLcList(a);
								}
							}	
						} else if(columnMaster.equals("CS事業所")) {
							if(businessNo == null || businessNo.equals("")){
								errorList.add(this.createItemError("CS事業所No", rowDataIndex, ExcelConst.REQUIRED_FOR_UPDATE));
								rowData.setFlagError(true);
								errorCount += 1;
							} else if (!Pattern.compile("[0-9]{1,}", Pattern.CASE_INSENSITIVE).matcher(businessNo).matches()) {
								errorList.add(this.createItemError("CS事業所No", rowDataIndex, ExcelConst.NOT_INTEGER));
								rowData.setFlagError(true);
								errorCount += 1;
							} else if(businessNo.length() > 3){
								errorList.add(this.createItemError("CS事業所No", rowDataIndex, ExcelConst.EXCEDD_LENGTH));
								ErrorDataDomain error = errorList.get(errorList.size() - 1);
								error.setExtraText("3");
								rowData.setFlagError(true);
								errorCount += 1;
							} else if(rowData.getActionFlag() != 2 && columnMapper.getDataByBusinessNo(Integer.parseInt(businessNo)) > 0) {
								errorList.add(this.createItemError("CS事業所No", rowDataIndex, ExcelConst.HAS_REGISTER_STRING));
								rowData.setFlagError(true);
								errorCount += 1;
							} else if(rowData.getActionFlag() == 2 && columnMapper.checkBusinessNoChanged(masterCode, Integer.parseInt(businessNo)) == 0) {
								errorList.add(this.createItemError("CS事業所No", rowDataIndex, ExcelConst.HAS_CHANGED));
								rowData.setFlagError(true);
								errorCount += 1;
							}else{
								rowData.setBusinessNo(businessNo);
							}
						}
					}
					rowDataIndex++;
					listColumn.add(rowData);	
				}
			}
			for(InsertColumnParamDomain obj: listColumn) {
				//Department
				if(obj.getColumnName().equals("部門")) {
					if((obj.getActionFlag() == 0 || obj.getActionFlag() == 1) && obj.getFlagError() == false) {
						importColumnMapper.insertDepartment(
								obj.getOdr(), 
								obj.getNameJa(), 
								obj.getNameEn(), 
								obj.getNameZh(),
								obj.getNameZw(), 
								US.getUserId(), 
								getProgramId()
								);
						successCount += 1;
						continue;
					}
					else if(obj.getActionFlag() == 2) {
						importColumnMapper.updateDepartment(
								obj.getOdr(), 
								obj.getNameJa(), 
								obj.getNameEn(), 
								obj.getNameZh(),
								obj.getNameZw(), 
								US.getUserId(), 
								getProgramId(),
								obj.getColumnCode()							
								);
						successCount += 1;
						continue;
					}
					else if(obj.getActionFlag() == 3) {
						importColumnMapper.deleteDepartment(US.getUserId(), getProgramId(), obj.getColumnCode());						
						successCount += 1;
						continue;
					}
				}
				// L/C
				else if(obj.getColumnName().equals("L/C")) {
					if((obj.getActionFlag() == 0 || obj.getActionFlag() == 1) && obj.getFlagError() == false){					
						importColumnMapper.insertLC(
								obj.getOdr(), 
								obj.getNameJa(), 
								obj.getNameEn(), 
								obj.getNameZh(),
								obj.getNameZw(), 
								US.getUserId(), 
								getProgramId());
						successCount += 1;
						continue;
					}
					else if(obj.getActionFlag() == 2) {
						importColumnMapper.updateLC(
								obj.getOdr(), 
								obj.getNameJa(), 
								obj.getNameEn(), 
								obj.getNameZh(),
								obj.getNameZw(), 
								US.getUserId(), 
								getProgramId(),
								obj.getColumnCode()
								);
						successCount += 1;
						continue;
					}
					else if(obj.getActionFlag() == 3) {
						importColumnMapper.deleteLC(US.getUserId(), getProgramId(), obj.getColumnCode());
						successCount += 1;
						continue;
					}
				}
				//Classification
				else if(obj.getColumnName().equals("分類")) {
					if((obj.getActionFlag() == 0 || obj.getActionFlag() == 1) && obj.getFlagError() == false){
						importColumnMapper.insertClass(
								obj.getOdr(), 
								obj.getNameJa(), 
								obj.getNameEn(), 
								obj.getNameZh(),
								obj.getNameZw(), 
								US.getUserId(), 
								getProgramId()
								);					
						successCount += 1;
						continue;
					}
					else if(obj.getActionFlag() == 2) {
						importColumnMapper.updateClass(
								obj.getOdr(), 
								obj.getNameJa(), 
								obj.getNameEn(), 
								obj.getNameZh(),
								obj.getNameZw(), 
								US.getUserId(), 
								getProgramId(),
								obj.getColumnCode()
								);
						successCount += 1;
						continue;
					}
					else if(obj.getActionFlag() == 3) {
						importColumnMapper.deleteClass(US.getUserId(), getProgramId(), obj.getColumnCode());
						successCount += 1;
						continue;
					}
				}
				// Model
				else if(obj.getColumnName().equals("機種")) {
					if((obj.getActionFlag() == 0 || obj.getActionFlag() == 1) && obj.getFlagError() == false){
						Long seq = columnMapper.getCSGM14_SEQNO();
						importColumnMapper.insertModel(
								obj.getOdr(), 
								obj.getNameJa(), 
								obj.getNameEn(), 
								obj.getNameZh(),
								obj.getNameZw(), 
								US.getUserId(), 
								getProgramId(),
								seq
								);
						if(obj.getLcList() != null && obj.getLcList().size() > 0) {
							for(LcKikaiDomain item : obj.getLcList()) {
								item.setMdlCd(seq);
							}
							columnMapper.registCSGM25(obj.getLcList(),getProgramId());
						}
						successCount += 1;
						continue;
					}
					else if(obj.getActionFlag() == 2) {
						importColumnMapper.updateModel(
								obj.getOdr(), 
								obj.getNameJa(), 
								obj.getNameEn(), 
								obj.getNameZh(),
								obj.getNameZw(), 
								US.getUserId(), 
								getProgramId(),
								obj.getColumnCode()
								);
						if(obj.getFlagLCError() == false) {
							columnMapper.delCSGM25(obj.getColumnCode());
							if(obj.getLcList() != null && obj.getLcList().size() > 0) {
								Long code = (long) Long.parseLong(obj.getColumnCode());
								for(LcKikaiDomain item : obj.getLcList()) {
									item.setMdlCd(code);
								}
								columnMapper.registCSGM25(obj.getLcList(),getProgramId());
							}
						}
						
						successCount += 1;
						continue;
					}
					else if(obj.getActionFlag() == 3) {
						importColumnMapper.deleteModel(US.getUserId(), getProgramId(), obj.getColumnCode());
						columnMapper.delCSGM25(obj.getColumnCode());
						successCount += 1;
						continue;
					}
				}
				//work
				else if(obj.getColumnName().equals("作業")) {
					if((obj.getActionFlag() == 0 || obj.getActionFlag() == 1) && obj.getFlagError() == false){			
						importColumnMapper.insertWork(
								obj.getOdr(), 
								obj.getNameJa(), 
								obj.getNameEn(), 
								obj.getNameZh(),
								obj.getNameZw(), 
								US.getUserId(), 
								getProgramId()
								);
						successCount += 1;
						continue;
					}
					else if(obj.getActionFlag() == 2) {
						importColumnMapper.updateWork(
								obj.getOdr(), 
								obj.getNameJa(), 
								obj.getNameEn(), 
								obj.getNameZh(),
								obj.getNameZw(), 
								US.getUserId(), 
								getProgramId(),
								obj.getColumnCode()
								);
						successCount += 1;
						continue;
					}
					else if(obj.getActionFlag() == 3) {
						importColumnMapper.deleteWork(US.getUserId(), getProgramId(), obj.getColumnCode());
						successCount += 1;
						continue;
					}
				}
				//part
				else if(obj.getColumnName().equals("部位")) {
					if((obj.getActionFlag() == 0 || obj.getActionFlag() == 1) && obj.getFlagError() == false){
						importColumnMapper.insertParts(
								obj.getOdr(), 
								obj.getNameJa(), 
								obj.getNameEn(), 
								obj.getNameZh(),
								obj.getNameZw(), 
								US.getUserId(), 
								getProgramId()
								);
						successCount += 1;
						continue;
					}
					else if(obj.getActionFlag() == 2) {
						importColumnMapper.updateParts(
								obj.getOdr(), 
								obj.getNameJa(), 
								obj.getNameEn(), 
								obj.getNameZh(),
								obj.getNameZw(), 
								US.getUserId(), 
								getProgramId(),
								obj.getColumnCode()
								);
						successCount += 1;
						continue;
					}
					else if(obj.getActionFlag() == 3) {
						importColumnMapper.deleteParts(US.getUserId(), getProgramId(), obj.getColumnCode());
						successCount += 1;
						continue;
					}
				}
				//CSBusinessOffice
				else if(obj.getColumnName().equals("CS事業所")) {
					if((obj.getActionFlag() == 0 || obj.getActionFlag() == 1) && obj.getFlagError() == false){
						columnMapper.insertBusinessOfiice(
								Integer.parseInt(obj.getBusinessNo()),
								obj.getOdr(), 
								obj.getNameJa(), 
								obj.getNameEn(), 
								obj.getNameZh(), 
								obj.getNameZw(), 
								US.getUserId(), 
								getProgramId()
							);
						successCount += 1;
						continue;
					} else if(obj.getActionFlag() == 2) {
						columnMapper.updateBusinessOfiice(
								obj.getOdr(), 
								obj.getNameJa(), 
								obj.getNameEn(), 
								obj.getNameZh(), 
								obj.getNameZw(), 
								US.getUserId(), 
								getProgramId(), 
								obj.getColumnCode()
							);
						successCount += 1;
						continue;
					} else if(obj.getActionFlag() == 3) {
						columnMapper.deleteBusinessOfiice(
								US.getUserId(), 
								getProgramId(), 
								obj.getColumnCode()
							);
						successCount += 1;
						continue;
					}
				}			
			}
			importResult.setSuccess(successCount); // number row insert success
			importResult.setError(errorCount); // number row insert error
			importResult.setErrorContentList(errorList); // list error
			response.setResult(importResult);
			transactionManager.commit(txStatus);
		}
		catch (Exception e) {
			transactionManager.rollback(txStatus);
			throw e;
		}
		return response;	
	}
	
	private boolean CheckColumn(String value) {
		String[] arrColumn = {"部門", "L/C", "分類", "機種", "作業", "部位", "CS事業所"};
        boolean contains = Arrays.stream(arrColumn).anyMatch(value::equals);	
        return contains;
	}
			
	private ErrorDataDomain createItemError(String columnName, int rowError, String message) {
		ErrorDataDomain errorItem = new ErrorDataDomain();
		errorItem.setColumnName(columnName);
		errorItem.setRowError(rowError);
		errorItem.setMessageError(message);
		return errorItem;
	}
	
	private Integer getDelFlag(String columnName, String columnCode) {
		Integer res = 0;
		switch(columnName) {
			case "部門":
				res =  importColumnMapper.getDELFLGDepartment(columnCode);
				break;
			case "L/C":
				res = importColumnMapper.getDELFLGLC(columnCode);
				break;
			case "分類":
				res = importColumnMapper.getDELFLGClass(columnCode);
				break;
			case "機種":
				res = importColumnMapper.getDELFLGModel(columnCode);
				break;
			case "作業":
				res = importColumnMapper.getDELFLGWork(columnCode);
				break;
			case "部位":
				res = importColumnMapper.getDELFLGParts(columnCode);
				break;
			case "CS事業所":
				res = importColumnMapper.getDELFLGCSBusinessOffice(columnCode);
				break;
			default:
				break;
		}
		return res == null ? 0 : res;
	}

}
