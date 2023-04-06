package jp.co.muratec.service.exportExcelMaster;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.apache.commons.io.FileUtils;
import org.apache.log4j.Logger;
import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.DataFormat;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.streaming.SXSSFCell;
import org.apache.poi.xssf.streaming.SXSSFRow;
import org.apache.poi.xssf.streaming.SXSSFSheet;
import org.apache.poi.xssf.streaming.SXSSFWorkbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.ResourceUtils;
import org.springframework.core.io.ClassPathResource;

import jp.co.muratec.Util.service.ApachePOI.WriteExcelUtil;
import jp.co.muratec.common.CollaboConst;
import jp.co.muratec.domain.dialogs.manual.ManualDataDomain;
import jp.co.muratec.domain.dialogs.skillTargetBusyo.SkillTargetBusyoDomain;
import jp.co.muratec.domain.exportExcelMaster.ColumnDataExport;
import jp.co.muratec.domain.exportExcelMaster.EmpDataExport;
import jp.co.muratec.domain.exportExcelMaster.EvalDataExport;
import jp.co.muratec.domain.exportExcelMaster.LevelDataExport;
import jp.co.muratec.domain.exportExcelMaster.MstLocationSearchCondition;
import jp.co.muratec.domain.exportExcelMaster.MstPartnerSearchCondition;
import jp.co.muratec.domain.exportExcelMaster.SkillRegisterDataExport;
import jp.co.muratec.domain.exportExcelMaster.SkillSearchCondition;
import jp.co.muratec.domain.manage.Busyo.APIResult.BusyoDetailDomain;
import jp.co.muratec.domain.manage.Busyo.APIResult.BusyoListDomain;
import jp.co.muratec.domain.manage.Column.APIResult.ColumnDetailDomain;
import jp.co.muratec.domain.manage.Column.APIResult.ColumnListDomain;
import jp.co.muratec.domain.manage.Evaluator.APIResult.EvaluatorListDomain;
import jp.co.muratec.domain.manage.InsiderEmployee.APIResult.InsiderEmployeeListDomain;
import jp.co.muratec.domain.manage.Level.APIResult.LevelListDomain;
import jp.co.muratec.domain.manage.PartnerEmployee.APIResult.PartnerEmployeeListDomain;
import jp.co.muratec.domain.manage.Skill.APIResult.SkillDetailDomain;
import jp.co.muratec.domain.manage.Skill.APIResult.SkillListDomain;
import jp.co.muratec.domain.skillEdit.APIResult.SkillEditDataDomain;
import jp.co.muratec.mapper.dialogs.ManualMapper;
import jp.co.muratec.mapper.dialogs.SkillTargetBusyoMapper;
import jp.co.muratec.mapper.manage.BusyoMapper;
import jp.co.muratec.mapper.manage.ColumnMapper;
import jp.co.muratec.mapper.manage.EvaluatorMapper;
import jp.co.muratec.mapper.manage.InsiderEmployeeMapper;
import jp.co.muratec.mapper.manage.LevelMapper;
import jp.co.muratec.mapper.manage.PartnerEmployeeMapper;
import jp.co.muratec.mapper.manage.SkillMapper;

@Service
@Transactional(readOnly = true)
public class ExportExcelMasterService extends BaseExcelOutput{
	/**************************
	 * logger螳夂ｾｩ
	 **************************/
	Logger logger = Logger.getLogger(this.getClass());
	/**************************
	 * TransactionManager縺ｮ螳夂ｾｩ
	 **************************/
	@Autowired
	PlatformTransactionManager txManager;
	
	@Autowired
	private SkillMapper skillMapper;
	
	@Autowired
	private ManualMapper manualMapper;
	
	@Autowired
	private SkillTargetBusyoMapper skillTargetBusyoMapper;
	
	@Autowired
	private LevelMapper levelMapper;
	
	@Autowired
	private EvaluatorMapper evaluatorMapper;
	
	@Autowired
	private InsiderEmployeeMapper insiderEmployeeMapper;
	
	@Autowired
	private PartnerEmployeeMapper partnerEmployeeMapper;
	
	@Autowired
	private BusyoMapper busyoMapper;
	
	@Autowired
	private ColumnMapper columnMapper;
	
	//skill register
	public List<SkillRegisterDataExport> getDataForExportSkill(List<Integer> skillCd, String lang) {
		List<SkillRegisterDataExport> listDataExport = new ArrayList<SkillRegisterDataExport>();
		
		List<ManualDataDomain> manualLists = new ArrayList<ManualDataDomain>();
		List<SkillTargetBusyoDomain> busyoLists = new ArrayList<SkillTargetBusyoDomain>();
		
		for(Integer value: skillCd) {
			SkillRegisterDataExport skillRegister = new SkillRegisterDataExport();
			manualLists = manualMapper.getListforExport(value);
			busyoLists = skillTargetBusyoMapper.getList(value, lang, null, null, null,1);
			skillRegister.setSkillCode(value);
			skillRegister.setManualLists(manualLists);
			skillRegister.setBusyoLists(busyoLists);
			
			listDataExport.add(skillRegister);
		}
		return listDataExport;
	}
	
	
	
	public ResErrorExcel exportDataSkill(
			SkillSearchCondition searchCondition,
			String lang) throws Exception{
		ResErrorExcel resObj = new ResErrorExcel();
		List<SkillListDomain> skillLists = new ArrayList<SkillListDomain>();		
		// File file = ResourceUtils.getFile(CollaboConst.TEMPLATE_XLSX_FILE_PATH_MASTER_1);
        InputStream fileRoot = new ClassPathResource(CollaboConst.TEMPLATE_XLSX_FILE_PATH_MASTER_1).getInputStream();
        File file = new File(CollaboConst.TEMPLATE_XLSX_FILE_PATH_MASTER_1);
        FileUtils.copyInputStreamToFile(fileRoot, file);

		FileInputStream in = new FileInputStream(file);
		Workbook wbTemp= new XSSFWorkbook(in);
		Workbook wb= new XSSFWorkbook();
		skillLists = skillMapper.getSkillList(
				searchCondition.getLc() != "" ? Integer.parseInt(searchCondition.getLc()) : null, 
				searchCondition.getCls() != "" ? Integer.parseInt(searchCondition.getCls()) : null, 
				searchCondition.getModel() != "" ? Integer.parseInt(searchCondition.getModel()) : null, 
				searchCondition.getWork() != "" ? Integer.parseInt(searchCondition.getWork()) : null, 
				searchCondition.getParts() != "" ? Integer.parseInt(searchCondition.getParts()) : null,
				(searchCondition.getSkillRequired() != "" && Integer.parseInt(searchCondition.getSkillRequired()) != 0) ? Integer.parseInt(searchCondition.getSkillRequired()) : null,
				lang);
		if(skillLists.size() == 0) {
			 resObj.setFileElement(excelConvert(wbTemp));
			 return resObj;
		}
		
		try {			
			Sheet sheet = wbTemp.getSheetAt(0);
			CellStyle style = getStyleSetting(wbTemp);
			Sheet sh = wb.createSheet(sheet.getSheetName());
			sh.setDisplayGridlines(false);
			if(sheet == null) {return null;}
			int RowNum = 2;
			for (int i = 0; i < skillLists.size(); i++) {	
				
				SkillDetailDomain skilDetail = new SkillDetailDomain();
				skilDetail = skillMapper.getSkillDetail(Integer.parseInt(skillLists.get(i).getSklCd()));
				
				WriteExcelUtil.setCellValue(sheet, "A",  RowNum, String.valueOf(skillLists.get(i).getSklCd()),style);
				WriteExcelUtil.setCellValue(sheet, "B",  RowNum, skillLists.get(i).getLcNm(),style);
				WriteExcelUtil.setCellValue(sheet, "C",  RowNum, skillLists.get(i).getClsNm(),style);
				WriteExcelUtil.setCellValue(sheet, "D",  RowNum, skillLists.get(i).getMdlNm(),style);
				WriteExcelUtil.setCellValue(sheet, "E",  RowNum, skillLists.get(i).getWrkNm(),style);
				WriteExcelUtil.setCellValue(sheet, "F",  RowNum, skillLists.get(i).getPtNm(),style);
				WriteExcelUtil.setCellValue(sheet, "G",  RowNum, String.valueOf(skillLists.get(i).getOdr()),style);
				
//				 int day = Integer.parseInt(skillLists.get(i).getDyEnable()) % 100;
//				 int month = (Integer.parseInt(skillLists.get(i).getDyEnable()) / 100) % 100;
//				 int year = Integer.parseInt(skillLists.get(i).getDyEnable())  / 10000;
				
				String date = skillLists.get(i).getDyEnable().substring(0, 4) + '/' + skillLists.get(i).getDyEnable().substring(4, 6)
						+ '/' + skillLists.get(i).getDyEnable().substring(6, 8);
				//WriteExcelUtil.setCellValue(sheet, "H",  RowNum, year + "/" + month + "/"+ day,style);
				WriteExcelUtil.setCellValue(sheet, "H",  RowNum,date,style);
				WriteExcelUtil.setCellValue(sheet, "I",  RowNum, String.valueOf(skillLists.get(i).getRequiredFlg()),style);
				
				WriteExcelUtil.setCellValue(sheet, "J",  RowNum, skilDetail.getSklNmJa(),style);
				WriteExcelUtil.setCellValue(sheet, "K",  RowNum, skilDetail.getSklDtlJa(),style);
				WriteExcelUtil.setCellValue(sheet, "L",  RowNum, skilDetail.getSklNmEn(),style);
				WriteExcelUtil.setCellValue(sheet, "M",  RowNum, skilDetail.getSklDtlEn(),style);
				WriteExcelUtil.setCellValue(sheet, "N",  RowNum, skilDetail.getSklNmZh(),style);
				WriteExcelUtil.setCellValue(sheet, "O",  RowNum, skilDetail.getSklDtlZh(),style);
				WriteExcelUtil.setCellValue(sheet, "P",  RowNum, skilDetail.getSklNmZw(),style);
				WriteExcelUtil.setCellValue(sheet, "Q",  RowNum, skilDetail.getSklDtlZw(),style);
				WriteExcelUtil.setCellValue(sheet, "R",  RowNum, String.valueOf(2),style);
								
				// Manual Data
				List<ManualDataDomain> manualLists = new ArrayList<ManualDataDomain>();
				manualLists = manualMapper.getList(Integer.parseInt(skillLists.get(i).getSklCd()), lang);
				
				// skill targetc
				List<SkillTargetBusyoDomain> skillTargetBusyoLists = new ArrayList<SkillTargetBusyoDomain>();
				skillTargetBusyoLists = skillTargetBusyoMapper.getList(
						Integer.parseInt(skillLists.get(i).getSklCd()), 
						lang, 
						null, 
						null, 
						null, 
						1);
				
				
					int startRowChild = manualLists.size() >= skillTargetBusyoLists.size() ? manualLists.size() + 1 : skillTargetBusyoLists.size() + 1;
					for(int j = RowNum + 1 ; j < startRowChild + RowNum; j++) {
						WriteExcelUtil.setCellValue(sheet, "S", j, "",style);
						WriteExcelUtil.setCellValue(sheet, "T", j, "",style);
						WriteExcelUtil.setCellValue(sheet, "U", j, "",style);
						WriteExcelUtil.setCellValue(sheet, "V", j, "" ,style);
						WriteExcelUtil.setCellValue(sheet, "W", j, "" ,style);	
						
						WriteExcelUtil.setCellValue(sheet, "X", j, "",style);
						WriteExcelUtil.setCellValue(sheet, "Y", j, "" ,style);
						WriteExcelUtil.setCellValue(sheet, "Z", j, "" ,style);
					}				
							 			
				int startRowManual = RowNum + 1;
				if(manualLists.size() > 0) {
					for(int j = 0; j < manualLists.size(); j++) {
//						copyOneRow(wbTemp,sheet,2,RowNum,26,false);
						WriteExcelUtil.setCellValue(sheet, "S",  startRowManual, String.valueOf(manualLists.get(j).getManualSeq()),style);
						WriteExcelUtil.setCellValue(sheet, "T",  startRowManual, manualLists.get(j).getManualName(),style);
						WriteExcelUtil.setCellValue(sheet, "U",  startRowManual, manualLists.get(j).getManualUrl(),style);
						WriteExcelUtil.setCellValue(sheet, "V",  startRowManual, lang ,style);
						WriteExcelUtil.setCellValue(sheet, "W",  startRowManual, String.valueOf(2) ,style);					
						startRowManual++;
					}
				}
			
				int startTargetBusyo = RowNum + 1;				
				if(skillTargetBusyoLists.size() > 0) {
					for(int k = 0; k < skillTargetBusyoLists.size(); k++) {		
						WriteExcelUtil.setCellValue(sheet, "X",  startTargetBusyo, String.valueOf(skillTargetBusyoLists.get(k).getBusyoCode()),style);
						WriteExcelUtil.setCellValue(sheet, "Y",  startTargetBusyo, skillTargetBusyoLists.get(k).getBusyoName() ,style);
						WriteExcelUtil.setCellValue(sheet, "Z",  startTargetBusyo, String.valueOf(2) ,style);									
						startTargetBusyo++;
					}
				}
				
				if(manualLists.size() == 0 && skillTargetBusyoLists.size() == 0) {
					
					WriteExcelUtil.setCellValue(sheet, "S",  startRowManual,"",style);
					WriteExcelUtil.setCellValue(sheet, "T",  startRowManual, "",style);
					WriteExcelUtil.setCellValue(sheet, "U",  startRowManual, "",style);
					WriteExcelUtil.setCellValue(sheet, "V",  startRowManual, "" ,style);
					WriteExcelUtil.setCellValue(sheet, "W",  startRowManual, "" ,style);		
					WriteExcelUtil.setCellValue(sheet, "X",  startTargetBusyo, "",style);
					WriteExcelUtil.setCellValue(sheet, "Y",  startTargetBusyo, "" ,style);
					WriteExcelUtil.setCellValue(sheet, "Z",  startTargetBusyo, "" ,style);	
					setBorderEndSheet(sheet,RowNum + 1,wbTemp);
					startRowManual++;
					startTargetBusyo++;
				}
				RowNum = startRowManual >= startTargetBusyo ? startRowManual : startTargetBusyo;
				if(i + 1 < skillLists.size()) {
					copyOneRow(wbTemp,sheet,1,RowNum - 1,26,true);
				}
				else if(manualLists.size() > 0 || skillTargetBusyoLists.size() > 0){
					setBorderEndSheet(sheet,RowNum - 1,wbTemp);
//					CellStyle sty = wbTemp.createCellStyle();
//					sty.setBorderBottom(BorderStyle.THIN);
//					WriteExcelUtil.setCellValue(sheet, "A",  RowNum - 1, "",sty);
//					WriteExcelUtil.setCellValue(sheet, "B",  RowNum - 1, "",sty);
//					WriteExcelUtil.setCellValue(sheet, "C",  RowNum - 1, "",sty);
//					WriteExcelUtil.setCellValue(sheet, "D",  RowNum - 1, "",sty);
//					WriteExcelUtil.setCellValue(sheet, "E",  RowNum - 1, "",sty);
//					WriteExcelUtil.setCellValue(sheet, "F",  RowNum - 1, "",sty);
//					WriteExcelUtil.setCellValue(sheet, "G",  RowNum - 1, "",sty);
//					WriteExcelUtil.setCellValue(sheet, "H",  RowNum - 1, "",sty);
//					WriteExcelUtil.setCellValue(sheet, "I",  RowNum - 1, "",sty);
//					
//					WriteExcelUtil.setCellValue(sheet, "J",  RowNum - 1, "",sty);
//					WriteExcelUtil.setCellValue(sheet, "K",  RowNum - 1, "",sty);
//					WriteExcelUtil.setCellValue(sheet, "L",  RowNum - 1, "",sty);
//					WriteExcelUtil.setCellValue(sheet, "M",  RowNum - 1, "",sty);
//					WriteExcelUtil.setCellValue(sheet, "N",  RowNum - 1, "",sty);
//					WriteExcelUtil.setCellValue(sheet, "O",  RowNum - 1, "",sty);
//					WriteExcelUtil.setCellValue(sheet, "P",  RowNum - 1, "",sty);
//					WriteExcelUtil.setCellValue(sheet, "Q",  RowNum - 1, "",sty);
//					WriteExcelUtil.setCellValue(sheet, "R",  RowNum - 1, "",sty);
				}
				
			}
			resObj.setFileElement(excelConvert(wbTemp));
		} catch (Exception ex) {
			throw ex;
		}finally{
			wbTemp.close();
			in.close();
		}
		return resObj;
	}
	
	public static void setBorderEndSheet(Sheet sheet, int rowNo, Workbook wbTemp) throws Exception {
		CellStyle sty = wbTemp.createCellStyle();
		sty.setBorderBottom(BorderStyle.THIN);
		WriteExcelUtil.setCellValue(sheet, "A",  rowNo, "",sty);
		WriteExcelUtil.setCellValue(sheet, "B",  rowNo, "",sty);
		WriteExcelUtil.setCellValue(sheet, "C",  rowNo, "",sty);
		WriteExcelUtil.setCellValue(sheet, "D",  rowNo, "",sty);
		WriteExcelUtil.setCellValue(sheet, "E",  rowNo, "",sty);
		WriteExcelUtil.setCellValue(sheet, "F",  rowNo, "",sty);
		WriteExcelUtil.setCellValue(sheet, "G",  rowNo, "",sty);
		WriteExcelUtil.setCellValue(sheet, "H",  rowNo, "",sty);
		WriteExcelUtil.setCellValue(sheet, "I",  rowNo, "",sty);
		
		WriteExcelUtil.setCellValue(sheet, "J",  rowNo, "",sty);
		WriteExcelUtil.setCellValue(sheet, "K",  rowNo, "",sty);
		WriteExcelUtil.setCellValue(sheet, "L",  rowNo, "",sty);
		WriteExcelUtil.setCellValue(sheet, "M",  rowNo, "",sty);
		WriteExcelUtil.setCellValue(sheet, "N",  rowNo, "",sty);
		WriteExcelUtil.setCellValue(sheet, "O",  rowNo, "",sty);
		WriteExcelUtil.setCellValue(sheet, "P",  rowNo, "",sty);
		WriteExcelUtil.setCellValue(sheet, "Q",  rowNo, "",sty);
		WriteExcelUtil.setCellValue(sheet, "R",  rowNo, "",sty);
	}
//	
//	//export Level
//	public ResErrorExcel exportDataLevel(LevelDataExport searchCondition, String lang) throws Exception{
//		ResErrorExcel resObj = new ResErrorExcel();	
//		List<LevelListDomain> listLevels = new ArrayList<LevelListDomain>();
//		File file = ResourceUtils.getFile(CollaboConst.TEMPLATE_XLSX_FILE_PATH_MASTER_2);
//		FileInputStream in = new FileInputStream(file);
//		Workbook wbTemp= new XSSFWorkbook(in);
//		listLevels = levelMapper.getLevelList(
//				searchCondition.getModel() != "" ? searchCondition.getModel() : null, 
//				searchCondition.getWork() != "" ? searchCondition.getWork() : null,
//				lang);
//		if(listLevels.size() == 0) {
//			resObj.setFileElement(excelConvert(wbTemp));		
//			return resObj;
//		}
//		
//		try {			
//			Sheet sheet = wbTemp.getSheetAt(0);
//			CellStyle style = getStyleSetting(wbTemp);
//			if(sheet == null) {return null;}
//			int RowNum = 2; 
//			for (int i = 0; i < listLevels.size(); i++) {
//				WriteExcelUtil.setCellValue(sheet, "A",  RowNum, String.valueOf(listLevels.get(i).getLevelSeqNo()),style);
//				WriteExcelUtil.setCellValue(sheet, "B",  RowNum, listLevels.get(i).getModelName(), style);
//				WriteExcelUtil.setCellValue(sheet, "C",  RowNum, listLevels.get(i).getWorkName(), style);		
//				WriteExcelUtil.setCellValue(sheet, "D",  RowNum,  String.valueOf(listLevels.get(i).getLevelValue()), style);
//				WriteExcelUtil.setCellValue(sheet, "E",  RowNum, String.valueOf(listLevels.get(i).getRequestNumber()), style);
//				WriteExcelUtil.setCellValue(sheet, "F",  RowNum,  String.valueOf(2), style);
//				RowNum++;
//			}
//			resObj.setFileElement(excelConvert(wbTemp));
//		} catch (Exception ex) {
//			throw ex;
//		}finally{
//			wbTemp.close();
//			in.close();
//		}
//		return resObj;
//	}
//
//	//Eval export
//	public ResErrorExcel exportDataEval(EvalDataExport searchCondition, String lang) throws Exception{	
//		ResErrorExcel resObj = new ResErrorExcel();
//		List<EvaluatorListDomain> listEvals = new ArrayList<EvaluatorListDomain>();
//		File file = ResourceUtils.getFile(CollaboConst.TEMPLATE_XLSX_FILE_PATH_MASTER_3);
//		FileInputStream in = new FileInputStream(file);
//		Workbook wbTemp= new XSSFWorkbook(in);
//		listEvals = evaluatorMapper.getEvaluatorList(
//				lang, 
//				searchCondition.getEvalUsrnm() != "" ? searchCondition.getEvalUsrnm() : null, 
//				searchCondition.getDepartment() != "" ? searchCondition.getDepartment() : null, 
//				searchCondition.getOffice() != "" ? searchCondition.getOffice() : null, 
//				searchCondition.getBusyo() != "" ? Integer.parseInt(searchCondition.getBusyo()) : null);
//		if(listEvals.size() == 0) {
//			resObj.setFileElement(excelConvert(wbTemp));		
//			return resObj;
//		}
//	
//		try {			
//			Sheet sheet = wbTemp.getSheetAt(0);
//			CellStyle style = getStyleSetting(wbTemp);
//			if(sheet == null) {return null;}
//			int RowNum = 2; 
//			for (int i = 0; i < listEvals.size(); i++) {
//				WriteExcelUtil.setCellValue(sheet, "A",  RowNum, listEvals.get(i).getEvaluatorCode(),style);
//				WriteExcelUtil.setCellValue(sheet, "B",  RowNum, listEvals.get(i).getBushoName(), style);
//				WriteExcelUtil.setCellValue(sheet, "C",  RowNum, listEvals.get(i).getEvaluatorName(), style);		
//				WriteExcelUtil.setCellValue(sheet, "D",  RowNum, String.valueOf(listEvals.get(i).getEvaluatorOrder()), style);
//				WriteExcelUtil.setCellValue(sheet, "E",  RowNum,  String.valueOf(2), style);
//				RowNum++;
//			}
//			resObj.setFileElement(excelConvert(wbTemp));
//		} catch (Exception ex) {
//			throw ex;
//		}finally{
//			wbTemp.close();
//			in.close();
//		}
//		return resObj;
//	}
//	
//	//Emp export
//	public ResErrorExcel exportDataEmp(EmpDataExport searchCondition, String lang) throws Exception{
//		ResErrorExcel resObj = new ResErrorExcel();
//		List<InsiderEmployeeListDomain> insiderEmployeeLists = new ArrayList<InsiderEmployeeListDomain>();
//		File file = ResourceUtils.getFile(CollaboConst.TEMPLATE_XLSX_FILE_PATH_MASTER_4);
//		FileInputStream in = new FileInputStream(file);
//		Workbook wbTemp= new XSSFWorkbook(in);
//		insiderEmployeeLists = insiderEmployeeMapper.getInsiderEmployeeList(
//				lang, 
//				searchCondition.getUsrid() != "" ? searchCondition.getUsrid() : null, 
//				searchCondition.getUsrnm() != "" ? searchCondition.getUsrnm() : null, 
//				searchCondition.getDepartment() != "" ? searchCondition.getDepartment() : null, 
//				searchCondition.getOffice() != "" ? searchCondition.getOffice() : null, 
//				searchCondition.getBusyo() != "" ? Integer.parseInt(searchCondition.getBusyo()) : null);
//		if(insiderEmployeeLists.size() == 0) {
//			resObj.setFileElement(excelConvert(wbTemp));			
//			return resObj;
//		}
//		
//		try {			
//			Sheet sheet = wbTemp.getSheetAt(0);
//			CellStyle style = getStyleSetting(wbTemp);
//			if(sheet == null) {return null;}
//			int RowNum = 2; 
//			for (int i = 0; i < insiderEmployeeLists.size(); i++) {
//				WriteExcelUtil.setCellValue(sheet, "A",  RowNum, String.valueOf(insiderEmployeeLists.get(i).getEmployeeSeqno()),style);
//				WriteExcelUtil.setCellValue(sheet, "B",  RowNum, insiderEmployeeLists.get(i).getDepartmentName(), style);
//				WriteExcelUtil.setCellValue(sheet, "C",  RowNum, insiderEmployeeLists.get(i).getBusyoNameA(), style);		
//				WriteExcelUtil.setCellValue(sheet, "D",  RowNum, insiderEmployeeLists.get(i).getBusyoNameB(), style);
//				WriteExcelUtil.setCellValue(sheet, "E",  RowNum, insiderEmployeeLists.get(i).getEmployeeCode(), style);
//				WriteExcelUtil.setCellValue(sheet, "F",  RowNum, insiderEmployeeLists.get(i).getEmployeeName(), style);
//				WriteExcelUtil.setCellValue(sheet, "G",  RowNum, insiderEmployeeLists.get(i).getMailAddress(), style);			
//				WriteExcelUtil.setCellValue(sheet, "H",  RowNum,  String.valueOf(2), style);
//				RowNum++;
//			}
//			resObj.setFileElement(excelConvert(wbTemp));
//		} catch (Exception ex) {
//			throw ex;
//		}finally{
//			wbTemp.close();
//			in.close();
//		}
//		return resObj;
//	}
//	
//	//Partner Export
//	public ResErrorExcel exportDataPartner(MstPartnerSearchCondition searchCondition,String lang) throws Exception{
//		ResErrorExcel resObj = new ResErrorExcel();
//		List<PartnerEmployeeListDomain> partnerlists = new ArrayList<PartnerEmployeeListDomain>();
//		File file = ResourceUtils.getFile(CollaboConst.TEMPLATE_XLSX_FILE_PATH_MASTER_5);
//		FileInputStream in = new FileInputStream(file);
//		Workbook wbTemp= new XSSFWorkbook(in);
//		partnerlists = partnerEmployeeMapper.getPartnerEmployeeList(
//				lang, 
//				searchCondition.getUsrid() != "" ? searchCondition.getUsrid() : null, 
//				searchCondition.getUsrnm() != "" ? searchCondition.getUsrnm() : null, 
//				searchCondition.getBusyo() != "" ? Integer.parseInt(searchCondition.getBusyo()) : null);
//		if(partnerlists.size() == 0) {
//			resObj.setFileElement(excelConvert(wbTemp));			
//			return resObj;
//		}
//		
//		try {			
//			Sheet sheet = wbTemp.getSheetAt(0);
//			CellStyle style = getStyleSetting(wbTemp);
//			if(sheet == null) {return null;}
//			int RowNum = 2; 
//			for (int i = 0; i < partnerlists.size(); i++) {
//				WriteExcelUtil.setCellValue(sheet, "A",  RowNum, partnerlists.get(i).getBusyoNameA(),style);
//				WriteExcelUtil.setCellValue(sheet, "B",  RowNum, partnerlists.get(i).getBusyoNameB(), style);
//				WriteExcelUtil.setCellValue(sheet, "C",  RowNum, partnerlists.get(i).getEmployeeCode(), style);		
//				WriteExcelUtil.setCellValue(sheet, "D",  RowNum, partnerlists.get(i).getEmployeeName(), style);
//				WriteExcelUtil.setCellValue(sheet, "E",  RowNum,  String.valueOf(2), style);
//				RowNum++;
//			}
//			resObj.setFileElement(excelConvert(wbTemp));
//		} catch (Exception ex) {
//			throw ex;
//		}finally{
//			wbTemp.close();
//			in.close();
//		}
//		
//		return resObj;
//	}
//	
//	//Location export
//	public ResErrorExcel exportDataLoc(MstLocationSearchCondition searchCondition, String lang) throws Exception{	
//		ResErrorExcel resObj = new ResErrorExcel();
//		List<BusyoListDomain> busyoLists = new ArrayList<BusyoListDomain>();
//		File file = ResourceUtils.getFile(CollaboConst.TEMPLATE_XLSX_FILE_PATH_MASTER_6);
//		FileInputStream in = new FileInputStream(file);
//		Workbook wbTemp= new XSSFWorkbook(in);
//		busyoLists = busyoMapper.getBusyoList(
//				lang, 
//				searchCondition.getDepartment() != "" ? searchCondition.getDepartment() : null, 
//				searchCondition.getOffice() != "" ? searchCondition.getOffice() : null, 
//				searchCondition.getBusyo() != "" ? searchCondition.getBusyo() : null);
//		if(busyoLists.size() == 0) {
//			resObj.setFileElement(excelConvert(wbTemp));	
//			return resObj;
//		}
//		
//		try {			
//			Sheet sheet = wbTemp.getSheetAt(0);
//			CellStyle style = getStyleSetting(wbTemp);
//			if(sheet == null) {return null;}
//			int RowNum = 2; 
//			for (int i = 0; i < busyoLists.size(); i++) {
//				WriteExcelUtil.setCellValue(sheet, "A",  RowNum, busyoLists.get(i).getDepartmentCode(),style);
//				WriteExcelUtil.setCellValue(sheet, "B",  RowNum, String.valueOf(busyoLists.get(i).getBusyoOdr()), style);
//				WriteExcelUtil.setCellValue(sheet, "C",  RowNum, busyoLists.get(i).getDepartmentName(), style);		
//				WriteExcelUtil.setCellValue(sheet, "D",  RowNum, busyoLists.get(i).getOfficeName(), style);
//					
//				BusyoDetailDomain busydetail = new BusyoDetailDomain();
//				busydetail = busyoMapper.getBusyoDetail(busyoLists.get(i).getBusyoNo());
//				
//				WriteExcelUtil.setCellValue(sheet, "E",  RowNum, busydetail.getNameJa(), style);
//				WriteExcelUtil.setCellValue(sheet, "F",  RowNum, busydetail.getNameEn(), style);
//				WriteExcelUtil.setCellValue(sheet, "G",  RowNum, busydetail.getNameZh(), style);
//				WriteExcelUtil.setCellValue(sheet, "H",  RowNum, busydetail.getNameZw(), style);
//				
//				WriteExcelUtil.setCellValue(sheet, "I",  RowNum,  String.valueOf(2), style);
//				RowNum++;
//			}
//			resObj.setFileElement(excelConvert(wbTemp));
//		} catch (Exception ex) {
//			throw ex;
//		}finally{
//			wbTemp.close();
//			in.close();
//		}		
//		return resObj;
//	}
//	
//	//Column export
//	public ResErrorExcel exportDataColumn(String searchCondition, String lang) throws Exception{
//		ResErrorExcel resObj = new ResErrorExcel();
//		String columnMaster = "";
//		List<ColumnListDomain> columnLists = new ArrayList<ColumnListDomain>();
//		File file = ResourceUtils.getFile(CollaboConst.TEMPLATE_XLSX_FILE_PATH_MASTER_7);
//		FileInputStream in = new FileInputStream(file);
//		Workbook wbTemp= new XSSFWorkbook(in);
//		switch (searchCondition){
//		case "1" :
//			columnLists = columnMapper.getDepartmentList(lang);
//			columnMaster = "部門";
//			break;
//		case "2" :
//			columnLists = columnMapper.getLCList(lang);
//			columnMaster = "L/C";
//			break;
//		case "3":
//			columnLists = columnMapper.getClassList(lang);
//			columnMaster = "分類";
//			break;
//		case "4":
//			columnLists = columnMapper.getModelList(lang);
//			columnMaster = "機種";
//			break;
//		case "5":
//			columnLists = columnMapper.getWorkList(lang);
//			columnMaster = "作業";
//			break;
//		case "6":
//			columnLists = columnMapper.getPartsList(lang);
//			columnMaster = "部位";
//			break;
//		}
//		
//		if(columnLists.size() == 0) {
//			resObj.setFileElement(excelConvert(wbTemp));		
//			return resObj;
//		}
//		
//		try {			
//			Sheet sheet = wbTemp.getSheetAt(0);
//			CellStyle style = getStyleSetting(wbTemp);
//			if(sheet == null) {return null;}
//			int RowNum = 2; 
//			for (int i = 0; i < columnLists.size(); i++) {
//				
//				WriteExcelUtil.setCellValue(sheet, "A",  RowNum, columnMaster,style);
//				WriteExcelUtil.setCellValue(sheet, "B",  RowNum, columnLists.get(i).getColumnCode() ,style);
//				WriteExcelUtil.setCellValue(sheet, "C",  RowNum, columnLists.get(i).getColumnName() ,style);
//				WriteExcelUtil.setCellValue(sheet, "D",  RowNum, String.valueOf(columnLists.get(i).getOdr()), style);
//				
//				
//				ColumnDetailDomain columnDetail = new ColumnDetailDomain();
//				switch (searchCondition){
//				case "1" :
//					columnDetail = columnMapper.getDepartmentDetail(columnLists.get(i).getColumnCode());
//					break;
//				case "2" :
//					columnDetail = columnMapper.getLCDetail(columnLists.get(i).getColumnCode());
//					break;
//				case "3":
//					columnDetail = columnMapper.getClassDetail(columnLists.get(i).getColumnCode());
//					break;
//				case "4":
//					columnDetail = columnMapper.getModelDetail(columnLists.get(i).getColumnCode());
//					break;
//				case "5":
//					columnDetail = columnMapper.getWorkDetail(columnLists.get(i).getColumnCode());
//					break;
//				case "6":
//					columnDetail = columnMapper.getPartsDetail(columnLists.get(i).getColumnCode());
//					break;
//				}
//				
//				WriteExcelUtil.setCellValue(sheet, "E",  RowNum, columnDetail.getNameJa(), style);
//				WriteExcelUtil.setCellValue(sheet, "F",  RowNum, columnDetail.getNameEn(), style);
//				WriteExcelUtil.setCellValue(sheet, "G",  RowNum, columnDetail.getNameZh(), style);
//				WriteExcelUtil.setCellValue(sheet, "H",  RowNum, columnDetail.getNameZw(), style);
//				
//				WriteExcelUtil.setCellValue(sheet, "I",  RowNum,  String.valueOf(2), style);
//				RowNum++;
//			}
//			resObj.setFileElement(excelConvert(wbTemp));
//		} catch (Exception ex) {
//			throw ex;
//		}finally{
//			wbTemp.close();
//			in.close();
//		}		
//		return resObj;
//	}
	
	private CellStyle getStyleSetting(Workbook book){
		//罫線
		CellStyle style = book.createCellStyle();
		style.setBorderTop(BorderStyle.THIN);
		style.setBorderBottom(BorderStyle.THIN);
		style.setBorderLeft(BorderStyle.THIN);
		style.setBorderRight(BorderStyle.THIN);

		//文字書式
		DataFormat dataFormat = book.createDataFormat();
		style.setDataFormat(dataFormat.getFormat("text"));

		return style;
	}

		public static void copyOneRow(Workbook workbook, Sheet worksheet, int sourceRowNum, int destinationRowNum,
				int colNumber, boolean copyValue) {
			// Get the source / new row
			Row newRow = worksheet.createRow(destinationRowNum);
			Row sourceRow = worksheet.getRow(sourceRowNum);
			// Loop through source columns to add to new row
			for (int i = 0; i < colNumber; i++) {
				// Grab a copy of the old/new cell
				Cell oldCell = sourceRow.getCell(i);
				Cell newCell = newRow.createCell(i);

				
				// If the old cell is null jump to next cell
				if (oldCell == null) {
					newCell = null;
					continue;
				}
				if(copyValue == true) {
					switch (oldCell.getCellType()) {
					case BLANK:
						newCell.setCellValue(oldCell.getStringCellValue());
						break;
					case BOOLEAN:
						newCell.setCellValue(oldCell.getBooleanCellValue());
						break;
					case ERROR:
						newCell.setCellErrorValue(oldCell.getErrorCellValue());
						break;
					case FORMULA:
						newCell.setCellFormula(oldCell.getCellFormula());
						break;
					case NUMERIC:
						newCell.setCellValue(oldCell.getNumericCellValue());
						break;
					case STRING:
						newCell.setCellValue(oldCell.getRichStringCellValue());
						break;
					default:
						break;
					}
				}
				
				// Copy style from old cell and apply to new cell
				CellStyle newCellStyle = workbook.createCellStyle();
				newCellStyle.cloneStyleFrom(oldCell.getCellStyle());
				newCell.setCellStyle(newCellStyle);
			}
		}
		
	
}
