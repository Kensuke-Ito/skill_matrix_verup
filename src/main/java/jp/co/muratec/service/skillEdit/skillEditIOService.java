package jp.co.muratec.service.skillEdit;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.List;
import java.util.ArrayList;

import org.apache.commons.lang3.ObjectUtils;
import org.apache.poi.ss.usermodel.*;
import org.springframework.web.multipart.MultipartFile;
import org.apache.poi.openxml4j.util.ZipSecureFile;

import jp.co.muratec.Util.domain.DateGetEnum;
import jp.co.muratec.Util.service.DecodeTextUtil;
import jp.co.muratec.Util.service.ApachePOI.*;

import jp.co.muratec.mapper.skillEdit.SkillEditIOMapper;

import jp.co.muratec.domain.skillEdit.IO.*;
import jp.co.muratec.domain.skillEdit.APIResult.SkillEditDataDomain;
import jp.co.muratec.domain.skillEdit.APIResult.SkillEditDataExportExcel;
import jp.co.muratec.domain.skillEdit.APIResult.SkillEditModifyDomain;


@Service
@Transactional(readOnly = true)
public class skillEditIOService {

	@Autowired
	private skillEditService skillEditService;

	@Autowired
	private SkillEditIOMapper SkillEditIOMapper;

    /** 蜃ｺ蜉帙ユ繝ｳ繝励Ξ繝ｼ繝医ヵ繧｡繧､繝ｫ繝代せ(ja)(螟夜Κ險ｭ螳壼�､) */
	@Value("${SkillInputIO.FilePathJA}")
	String FilePathJA;
     
    /** 蜃ｺ蜉帙ユ繝ｳ繝励Ξ繝ｼ繝医ヵ繧｡繧､繝ｫ繝代せ(en)(螟夜Κ險ｭ螳壼�､) */
	@Value("${SkillInputIO.FilePathEN}")
	String FilePathEN;
     
    /** 蜃ｺ蜉帙ユ繝ｳ繝励Ξ繝ｼ繝医ヵ繧｡繧､繝ｫ繝代せ(zh)(螟夜Κ險ｭ螳壼�､) */
	@Value("${SkillInputIO.FilePathZH}")
	String FilePathZH;
     
    /** 蜃ｺ蜉帙ユ繝ｳ繝励Ξ繝ｼ繝医ヵ繧｡繧､繝ｫ繝代せ(zw)(螟夜Κ險ｭ螳壼�､) */
	@Value("${SkillInputIO.FilePathZW}")
	String FilePathZW;

    /** 繝舌�ｼ繧ｸ繝ｧ繝ｳ諠�蝣ｱ繧定ｨ伜�･縺励◆繧ｻ繝ｫ(螟夜Κ險ｭ螳壼�､) */
	@Value("${SkillInputIO.VersionCell}")
	String VersionCell;
    
    /** 髢句ｧ玖｡�(螟夜Κ險ｭ螳壼�､) */
	@Value("${SkillInputIO.StartRow}")
    int StartRow;

	/**
	 * 繧ｨ繧ｯ繧ｹ繝昴�ｼ繝育畑繝�繝ｳ繝励Ξ繝ｼ繝医ヵ繧｡繧､繝ｫ縺ｮ繝代せ繧貞叙蠕�
	 */
	private String getExportTemplatePath(String lang) throws Exception{
		String FilePath;
		
		switch (lang){
			case "ja" :
				FilePath = DecodeTextUtil.decodeProperties(FilePathJA);
				break;
			case "en" :
				FilePath = DecodeTextUtil.decodeProperties(FilePathEN);
				break;
			case "zh" :
				FilePath = DecodeTextUtil.decodeProperties(FilePathZH);
				break;
			case "zw" :
				FilePath = DecodeTextUtil.decodeProperties(FilePathZW);
				break;
			default:
				throw new IllegalArgumentException("undefined language.");
		}
		return FilePath;
	}

	// logger螳夂ｾｩ
	Logger logger = LoggerFactory.getLogger(getClass().getName());
	
	//蝗ｺ螳夊ｦ∫ｴ�螳夂ｾｩ
	final String strCell_userId = "B1";
	final String strCell_userName = "D1";
	final String strCell_departmentName = "F1";
	final String strCell_officeName = "B2";
	final String strCell_busyoName1 = "D2";
	final String strCell_busyoName2 = "F2";
	final String strCell_exportDate = "B3";
	
	final String strHeaderCell_LC = "A6";
	final String headerText_LC = "L/C";
	
	final String strColumn_lcName = "A";
	final String strColumn_className = "B";
	final String strColumn_modelName = "C";
	final String strColumn_beginLevel = "D";
	final String strColumn_nowLevel = "E";
	final String strColumn_workName = "F";
	final String strColumn_partsName = "G";
	final String strColumn_skillName = "H";
	final String strColumn_skillDetail = "I";
	
	final String strColumn_requiredSkill = "J";
	final String strColumn_init = "K";
	final String strColumn_tgt = "L";
	final String strColumn_rst = "M";
	final String strColumn_trng = "N";
	final String strColumn_vrTrng = "O";
	final String strColumn_manualCount = "P";
	final String strColumn_skl_cd = "Q";


/*////////////////////////////////////////////////////////////////////////////////////
//繧､繝ｳ繝昴�ｼ繝医�ｻ繧ｨ繧ｯ繧ｹ繝昴�ｼ繝亥�ｦ逅�
////////////////////////////////////////////////////////////////////////////////////*/

	//繧ｨ繧ｯ繧ｹ繝昴�ｼ繝�Excel縺ｮ逕滓��
	public SkillEditDataExportExcel exportDataExcel(ExportDataParamDomain param) throws Exception{
		SkillEditDataExportExcel dataExport = new SkillEditDataExportExcel();
		SkillEditModifyDomain data = skillEditService.getData(param.getTargetUserId(), param.getYear(), param.getLCCD(), param.getCLSCD(), param.getMDLCD(), param.getLang());
		ModelInfoDomain modelInfo = SkillEditIOMapper.getModelInfo(param.getLCCD(), param.getCLSCD(), param.getMDLCD(), param.getLang()).get(0);
		UserInfoDomain userInfo = SkillEditIOMapper.getUserInfo(param.getTargetUserId(), param.getLang()).get(0);
		dataExport.setData(data);
		dataExport.setModelInfo(modelInfo);
		dataExport.setUserInfo(userInfo);
		return dataExport;
//		ZipSecureFile.setMinInflateRatio(0.001); //隱ｭ縺ｿ霎ｼ縺ｿ蟇ｾ雎｡縺ｫ縺ｧ縺阪ｋExcel繝輔ぃ繧､繝ｫ縺ｮ蝨ｧ邵ｮ邇�荳矩剞繧貞､画峩
//		String ExportTemplatePath = getExportTemplatePath(param.getLang());
//		try (
//			Workbook book = ReadExcelUtil.getWorkbook(ExportTemplatePath);
//		){
//			Sheet sheet = book.getSheetAt(0);
//			CellStyle style = getStyleSetting(book);
//
//			//蟇ｾ雎｡遉ｾ蜩｡諠�蝣ｱ縺ｮ譖ｸ霎ｼ縺ｿ
//			WriteExcelUtil.setCellValue(sheet, strCell_userId, param.getTargetUserId(), style);
//			WriteExcelUtil.setCellValue(sheet, strCell_userName, userInfo.getUSRNM(), style);
//			WriteExcelUtil.setCellValue(sheet, strCell_departmentName, userInfo.getDPMNM(), style);
//
//			WriteExcelUtil.setCellValue(sheet, strCell_officeName, userInfo.getOFFICENM(), style);
//			WriteExcelUtil.setCellValue(sheet, strCell_busyoName1, userInfo.getBUSYONM(), style);
//			WriteExcelUtil.setCellValue(sheet, strCell_busyoName2, userInfo.getBUSYONM2(), style);
//
//			WriteExcelUtil.setCellValue(sheet, strCell_exportDate, DateGetEnum.DateSplitted.getNowTime(), style);
//
//			//繧ｰ繝ｪ繝�繝画ュ蝣ｱ縺ｮ譖ｸ霎ｼ縺ｿ
//			int RowNum = StartRow; 
//			for (SkillEditDataDomain row : data.skillEditData) {
//				WriteExcelUtil.setCellValue(sheet, strColumn_lcName,  RowNum, modelInfo.getLCNM(), style);
//				WriteExcelUtil.setCellValue(sheet, strColumn_className,  RowNum, modelInfo.getCLSNM(), style);
//				WriteExcelUtil.setCellValue(sheet, strColumn_modelName,  RowNum, modelInfo.getMDLNM(), style);
//
//				WriteExcelUtil.setCellValue(sheet, strColumn_beginLevel,  RowNum, String.valueOf(data.levelInfo.getBeginLv()), style);
//				WriteExcelUtil.setCellValue(sheet, strColumn_nowLevel,  RowNum, String.valueOf(data.levelInfo.getNowLv()), style);
//				
//				WriteExcelUtil.setCellValue(sheet, strColumn_workName,  RowNum, row.wrkNm, style);
//				WriteExcelUtil.setCellValue(sheet, strColumn_partsName,  RowNum, row.ptNm, style);
//				WriteExcelUtil.setCellValue(sheet, strColumn_skillName,  RowNum, row.sklNm, style);
//				WriteExcelUtil.setCellValue(sheet, strColumn_skillDetail,  RowNum, row.sklDtl, style);
//				
//				WriteExcelUtil.setCellValue(sheet, strColumn_requiredSkill,RowNum , String.valueOf(row.requiredFlg),style);
//				WriteExcelUtil.setCellValue(sheet, strColumn_init,  RowNum, String.valueOf(row.init), style);
//				WriteExcelUtil.setCellValue(sheet, strColumn_tgt,  RowNum, String.valueOf(row.tgt), style);
//				WriteExcelUtil.setCellValue(sheet, strColumn_rst,  RowNum, String.valueOf(row.rst == 0 ? 0 : 1), style);
//				WriteExcelUtil.setCellValue(sheet, strColumn_trng,  RowNum, String.valueOf(row.trng), style);
//				WriteExcelUtil.setCellValue(sheet, strColumn_manualCount,  RowNum, row.mnlCnt, style);
//				WriteExcelUtil.setCellValue(sheet, strColumn_skl_cd,  RowNum, String.valueOf(row.sklCd), style);
//
//				RowNum++;
//			}
//			
//			sheet.setForceFormulaRecalculation(true);
//			return WriteExcelUtil.excelConvert(book);
//		} catch (Exception e) {
//			throw e;
//		}
	}

	/**
	 * 繧､繝ｳ繝昴�ｼ繝亥�ｦ逅�
	 *  繝�繝ｳ繝励Ξ繝ｼ繝医ヵ繧｡繧､繝ｫ縺ｨ繝輔ぃ繧､繝ｫ譖ｸ蠑上′荳�閾ｴ縺励↑縺�蝣ｴ蜷医�ｯ繧ｨ繝ｩ繝ｼ縺ｨ縺励※蜃ｦ逅�
	 */
	public List<ImportSkillEditDataDomain> importDataExcel(MultipartFile FileData, String lang, String targetUserId) throws Exception{
		//蝗ｺ螳夊ｦ∫ｴ�
		final String strCell_version = VersionCell;

		//excel2007莉･髯阪�ｮ譛�螟ｧ陦�
		final int maxRow = 1048576;


		List<ImportSkillEditDataDomain> importData = new ArrayList<>();

		ZipSecureFile.setMinInflateRatio(0.001); //隱ｭ縺ｿ霎ｼ縺ｿ蟇ｾ雎｡縺ｫ縺ｧ縺阪ｋExcel繝輔ぃ繧､繝ｫ縺ｮ蝨ｧ邵ｮ邇�荳矩剞繧貞､画峩
		try (
			// Excel縺ｮ繝悶ャ繧ｯ縺ｮ隱ｭ縺ｿ霎ｼ縺ｿ
			Workbook book = ReadExcelUtil.getWorkbook(FileData.getInputStream())
		) {
			Sheet sheet = book.getSheetAt(0);

			//繝輔ぃ繧､繝ｫ繝輔か繝ｼ繝槭ャ繝医メ繧ｧ繝�繧ｯ
			
			if(book.getNumberOfSheets() != 1){throw new IllegalArgumentException("format error.");} //繧ｷ繝ｼ繝医′蜊倅ｸ�縺ｧ縺ｪ縺�蝣ｴ蜷�
			String header_LC = getCellValue(sheet, strHeaderCell_LC);
			if(!validateLCHeader(header_LC, lang, strHeaderCell_LC)){
//			if(header_LC == null ||  !header_LC.equals(headerText_LC)) {
				//謖�螳壻ｽ咲ｽｮ縺ｫ繝倥ャ繝�譁�蟄怜�励�鍬/C縲阪′蟄伜惠縺励↑縺�ｼ昴ヵ繧ｩ繝ｼ繝槭ャ繝医′縺翫°縺励＞
				throw new IllegalStateException("format error.");
			}
			
			 
			String importVersion = getCellValue(sheet, strCell_version);
			if(!validateImportVersion(importVersion, lang, strCell_version)) {
				//    繧､繝ｳ繝昴�ｼ繝医ヵ繧｡繧､繝ｫ縺ｮ繝舌�ｼ繧ｸ繝ｧ繝ｳ縺後ユ繝ｳ繝励Ξ繝ｼ繝医ヵ繧｡繧､繝ｫ縺ｨ荳�閾ｴ縺励↑縺�
				// �ｼ� 繧､繝ｳ繝昴�ｼ繝医ヵ繧｡繧､繝ｫ縺ｮ繝舌�ｼ繧ｸ繝ｧ繝ｳ縺悟商縺� or 繝�繝ｳ繝励Ξ繝ｼ繝医�ｮ繝舌�ｼ繧ｸ繝ｧ繝ｳ險ｭ螳壹↓荳榊ｙ縺後≠繧�
				throw new IllegalStateException("invalid version.");
			}
			
			String userId = getCellValue(sheet, strCell_userId);
			if(userId == null || (userId != null && !userId.equals(targetUserId))) {
				//遉ｾ蜩｡逡ｪ蜿ｷ縺檎判髱｢陦ｨ遉ｺ荳ｭ縺ｮ繧ゅ�ｮ縺ｨExcel縺ｧ鬟溘＞驕輔▲縺ｦ縺�繧具ｼ晁ｪｭ霎ｼ繝輔ぃ繧､繝ｫ縺碁俣驕輔▲縺ｦ縺�繧�
				throw new IllegalStateException("incorrect userid.");
			}

			int RowNum = StartRow; 
			//荳企剞�ｼ戲xcel縺ｮ譛�螟ｧ陦梧焚
			for (int i = RowNum; i <= maxRow; i++) {
				String listEndChecker = getCellValue(sheet, strColumn_lcName, i);
				if(listEndChecker == null || listEndChecker.isEmpty()) {
					//繧ｻ繝ｫ縺檎ｩｺ�ｼ昴Μ繧ｹ繝医�ｮ邨らｫｯ
					break;
				}

				importData.add(new ImportSkillEditDataDomain(						
					getCellValue(sheet, strColumn_skl_cd,  i),
					getCellValue(sheet, strColumn_requiredSkill,  i),
					getCellValue(sheet, strColumn_init,  i),
					getCellValue(sheet, strColumn_tgt,  i),
					getCellValue(sheet, strColumn_rst,  i),
					getCellValue(sheet, strColumn_trng,  i),
					getCellValue(sheet, strColumn_vrTrng,  i)
				));
			}
		} catch (Exception e) {
			java.lang.System.out.println("excel read errored.");
			throw e;
		}

		return importData;
	}



	/**
	 * 蝓ｺ譛ｬ譖ｸ蠑上ｒ蜿門ｾ�
	 * @param book 蟇ｾ雎｡繝悶ャ繧ｯ
	 * @return 譖ｸ蠑剰ｨｭ螳�
	 */
	private CellStyle getStyleSetting(Workbook book){
		//鄂ｫ邱�
		CellStyle style = book.createCellStyle();
		style.setBorderTop(BorderStyle.THIN);
		style.setBorderBottom(BorderStyle.THIN);
		style.setBorderLeft(BorderStyle.THIN);
		style.setBorderRight(BorderStyle.THIN);

		//譁�蟄玲嶌蠑�
		DataFormat dataFormat = book.createDataFormat();
		style.setDataFormat(dataFormat.getFormat("text"));

		return style;
	}

	/**
	 * 繧ｻ繝ｫ蛟､繧貞叙蠕�
	 * @param sheet 蟇ｾ雎｡繧ｷ繝ｼ繝�
	 * @param strCol 蟇ｾ雎｡蛻�
	 * @param rowNo 蟇ｾ雎｡陦�
	 * @return 繧ｻ繝ｫ蛟､
	 * @throws Exception 繧ｻ繝ｫ蛟､縺ｮ蜿門ｾ怜､ｱ謨�
	 */
	private String getCellValue(Sheet sheet, String strCol, int rowNo) throws Exception{
		Cell cell = ReadExcelUtil.getCell(sheet, strCol, rowNo);
		String _cellString = ReadExcelUtil.getCheckedStringValue(cell);
		String cellString = ObjectUtils.defaultIfNull(_cellString, "");

		return cellString;
	}

	/**
	 * 繧ｻ繝ｫ蛟､繧貞叙蠕�
	 * @param sheet 蟇ｾ雎｡繧ｷ繝ｼ繝�
	 * @param position 蟇ｾ雎｡繧ｻ繝ｫ縺ｮ蠎ｧ讓�
	 * @return 繧ｻ繝ｫ蛟､
	 * @throws Exception 繧ｻ繝ｫ蛟､縺ｮ蜿門ｾ怜､ｱ謨�
	 */
	private String getCellValue(Sheet sheet, String position) throws Exception{
		Cell cell = ReadExcelUtil.getCell(sheet, position);
		String _cellString = ReadExcelUtil.getCheckedStringValue(cell);
		String cellString = ObjectUtils.defaultIfNull(_cellString, "");

		return cellString;
	}

	/**
	 * 繧､繝ｳ繝昴�ｼ繝医ヵ繧｡繧､繝ｫ縺ｮ繝舌�ｼ繧ｸ繝ｧ繝ｳ縺梧怙譁ｰ縺具ｼ�
	 * @param importVersion 繧､繝ｳ繝昴�ｼ繝�Exce蛛ｴ縺梧戟縺､繝舌�ｼ繧ｸ繝ｧ繝ｳ蛟､
	 * @param lang 險�隱�
	 * @param cellPosition_version 繝舌�ｼ繧ｸ繝ｧ繝ｳ蛟､縺悟ｭ伜惠縺吶ｋ繧ｻ繝ｫ蠎ｧ讓�
	 * @return 繝舌�ｼ繧ｸ繝ｧ繝ｳ蛟､縺梧ｭ｣蟶ｸ縺具ｼ�(繝悶Λ繝ｳ繧ｯ縺ｧ縺ｪ縺上�√ユ繝ｳ繝励Ξ繝ｼ繝医→繧､繝ｳ繝昴�ｼ繝医�ｮ繝舌�ｼ繧ｸ繝ｧ繝ｳ蛟､縺御ｸ�閾ｴ縺励※縺�繧九°�ｼ�)
	 * @throws Exception
	 */
	private boolean validateImportVersion(String importVersion, String lang, String cellPosition_version) throws Exception{

		ZipSecureFile.setMinInflateRatio(0.001); //隱ｭ縺ｿ霎ｼ縺ｿ蟇ｾ雎｡縺ｫ縺ｧ縺阪ｋExcel繝輔ぃ繧､繝ｫ縺ｮ蝨ｧ邵ｮ邇�荳矩剞繧貞､画峩
		String ExportTemplatePath = getExportTemplatePath(lang);
		try (
			Workbook book = ReadExcelUtil.getWorkbook(ExportTemplatePath);
		){
			Sheet sheet = book.getSheetAt(0);
			String templateVersion = getCellValue(sheet, cellPosition_version);

			return (
				importVersion != null && templateVersion != null 
				&& !templateVersion.equals("") 
				&& templateVersion.equals(importVersion)
			);
		}
	}

	/**
	 * 繧､繝ｳ繝昴�ｼ繝医ヵ繧｡繧､繝ｫ縺ｮ繝舌�ｼ繧ｸ繝ｧ繝ｳ縺梧怙譁ｰ縺具ｼ�
	 * @param importHeader 繧､繝ｳ繝昴�ｼ繝�Exce蛛ｴ縺梧戟縺､LC縺ｮ繝倥ャ繝�繧ｻ繝ｫ蛟､
	 * @param lang 險�隱�
	 * @param cellPosition_LCHeader LC縺ｮ繝倥ャ繝�縺悟ｭ伜惠縺吶ｋ繧ｻ繝ｫ蠎ｧ讓�
	 * @return LC縺ｮ繝倥ャ繝�縺後ユ繝ｳ繝励Ξ繝ｼ繝医→荳�閾ｴ縺励※縺�繧九°�ｼ�(隱ｭ霎ｼ繝輔ぃ繧､繝ｫ縺後ユ繝ｳ繝励Ξ繝ｼ繝医→蜷御ｸ�繝輔か繝ｼ繝槭ャ繝医°�ｼ�)
	 * @throws Exception
	 */
	//*
	private boolean validateLCHeader(String importHeader, String lang, String cellPosition_LCHeader) throws Exception{

		ZipSecureFile.setMinInflateRatio(0.001); //隱ｭ縺ｿ霎ｼ縺ｿ蟇ｾ雎｡縺ｫ縺ｧ縺阪ｋExcel繝輔ぃ繧､繝ｫ縺ｮ蝨ｧ邵ｮ邇�荳矩剞繧貞､画峩
		String ExportTemplatePath = getExportTemplatePath(lang);
		try (
			Workbook book = ReadExcelUtil.getWorkbook(ExportTemplatePath);
		){
			Sheet sheet = book.getSheetAt(0);
			String templateLCHeader= getCellValue(sheet, cellPosition_LCHeader);

			return (
				importHeader != null && templateLCHeader != null 
				&& !templateLCHeader.equals("") 
				&& templateLCHeader.equals(importHeader)
			);
		}
	}
	//*/

}
