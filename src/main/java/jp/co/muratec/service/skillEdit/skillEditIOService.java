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

    /** 出力テンプレートファイルパス(ja)(外部設定値) */
	@Value("${SkillInputIO.FilePathJA}")
	String FilePathJA;
     
    /** 出力テンプレートファイルパス(en)(外部設定値) */
	@Value("${SkillInputIO.FilePathEN}")
	String FilePathEN;
     
    /** 出力テンプレートファイルパス(zh)(外部設定値) */
	@Value("${SkillInputIO.FilePathZH}")
	String FilePathZH;
     
    /** 出力テンプレートファイルパス(zw)(外部設定値) */
	@Value("${SkillInputIO.FilePathZW}")
	String FilePathZW;

    /** バージョン情報を記載したセル(外部設定値) */
	@Value("${SkillInputIO.VersionCell}")
	String VersionCell;
    
    /** 開始行(外部設定値) */
	@Value("${SkillInputIO.StartRow}")
    int StartRow;

	/**
	 * エクスポート用テンプレートファイルのパスを取得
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

	// logger定義
	Logger logger = LoggerFactory.getLogger(getClass().getName());
	
	// 固定値定義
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
// インポート・エクスポート処理
////////////////////////////////////////////////////////////////////////////////////*/

	// エクスポート：Excelの生成
	public SkillEditDataExportExcel exportDataExcel(ExportDataParamDomain param) throws Exception{
		SkillEditDataExportExcel dataExport = new SkillEditDataExportExcel();
		SkillEditModifyDomain data = skillEditService.getData(param.getTargetUserId(), param.getYear(), param.getLCCD(), param.getCLSCD(), param.getMDLCD(), param.getLang());
		ModelInfoDomain modelInfo = SkillEditIOMapper.getModelInfo(param.getLCCD(), param.getCLSCD(), param.getMDLCD(), param.getLang()).get(0);
		UserInfoDomain userInfo = SkillEditIOMapper.getUserInfo(param.getTargetUserId(), param.getLang()).get(0);
		dataExport.setData(data);
		dataExport.setModelInfo(modelInfo);
		dataExport.setUserInfo(userInfo);
		return dataExport;
//		ZipSecureFile.setMinInflateRatio(0.001); // 読み込み対象にできるExcelファイルの圧縮率下限を変更
//		String ExportTemplatePath = getExportTemplatePath(param.getLang());
//		try (
//			Workbook book = ReadExcelUtil.getWorkbook(ExportTemplatePath);
//		){
//			Sheet sheet = book.getSheetAt(0);
//			CellStyle style = getStyleSetting(book);
//
//			// 対象社員情報の書込み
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
//			// グリッド情報の書込み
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
//				WriteExcelUtil.setCellValue(sheet, strColumn_vrTrng,  RowNum, String.valueOf(row.vrTrng), style);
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
	 * インポート処理
	 * テンプレートファイルとファイル書式が一致しない場合はエラーとして処理
	 */
	public List<ImportSkillEditDataDomain> importDataExcel(MultipartFile FileData, String lang, String targetUserId) throws Exception{
		// 固定値
		final String strCell_version = VersionCell;

		// excel2007以降の最大行
		final int maxRow = 1048576;


		List<ImportSkillEditDataDomain> importData = new ArrayList<>();

		ZipSecureFile.setMinInflateRatio(0.001); // 読み込み対象にできるExcelファイルの圧縮率下限を変更
		try (
			// Excelのブックの読み込み
			Workbook book = ReadExcelUtil.getWorkbook(FileData.getInputStream())
		) {
			Sheet sheet = book.getSheetAt(0);

			// ファイルフォーマットチェック
			
			if(book.getNumberOfSheets() != 1){throw new IllegalArgumentException("format error.");} // シートが単一でない場合
			String header_LC = getCellValue(sheet, strHeaderCell_LC);
			if(!validateLCHeader(header_LC, lang, strHeaderCell_LC)){
//			if(header_LC == null ||  !header_LC.equals(headerText_LC)) {
				// 指定位置にヘッダ文字列「L/C」が存在しない→フォーマットがおかしい
				throw new IllegalStateException("format error.");
			}
			
			 
			String importVersion = getCellValue(sheet, strCell_version);
			if(!validateImportVersion(importVersion, lang, strCell_version)) {
				// インポートファイルのバージョンがテンプレートファイルと一致しない
				// → インポートファイルのバージョンが古い or テンプレートのバージョン設定に不具合がある
				throw new IllegalStateException("invalid version.");
			}
			
			String userId = getCellValue(sheet, strCell_userId);
			if(userId == null || (userId != null && !userId.equals(targetUserId))) {
				// 社員番号が画面表示中のものとExcelで食い違っている→読込ファイルが間違っている
				throw new IllegalStateException("incorrect userid.");
			}

			int RowNum = StartRow; 
			// 上限＝Excelの最大行数
			for (int i = RowNum; i <= maxRow; i++) {
				String listEndChecker = getCellValue(sheet, strColumn_lcName, i);
				if(listEndChecker == null || listEndChecker.isEmpty()) {
					// セルが空→リストの終端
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
	 * 基本書式を取得
	 * @param book 対象ブック
	 * @return 書式設定
	 */
	private CellStyle getStyleSetting(Workbook book){
		// 罫線
		CellStyle style = book.createCellStyle();
		style.setBorderTop(BorderStyle.THIN);
		style.setBorderBottom(BorderStyle.THIN);
		style.setBorderLeft(BorderStyle.THIN);
		style.setBorderRight(BorderStyle.THIN);

		// 文字書式
		DataFormat dataFormat = book.createDataFormat();
		style.setDataFormat(dataFormat.getFormat("text"));

		return style;
	}

	/**
	 * セル値を取得
	 * @param sheet 対象シート
	 * @param strCol 対象列
	 * @param rowNo 対象行
	 * @return セル値
	 * @throws Exception セル値の取得失敗
	 */
	private String getCellValue(Sheet sheet, String strCol, int rowNo) throws Exception{
		Cell cell = ReadExcelUtil.getCell(sheet, strCol, rowNo);
		String _cellString = ReadExcelUtil.getCheckedStringValue(cell);
		String cellString = ObjectUtils.defaultIfNull(_cellString, "");

		return cellString;
	}

	/**
	 * セル値を取得
	 * @param sheet 対象シート
	 * @param position 対象セルの座標
	 * @return セル値
	 * @throws Exception セル値の取得失敗
	 */
	private String getCellValue(Sheet sheet, String position) throws Exception{
		Cell cell = ReadExcelUtil.getCell(sheet, position);
		String _cellString = ReadExcelUtil.getCheckedStringValue(cell);
		String cellString = ObjectUtils.defaultIfNull(_cellString, "");

		return cellString;
	}

	/**
	 * インポートファイルのバージョンが最新か
	 * @param importVersion インポートExcelが持つバージョン値
	 * @param lang 言語
	 * @param cellPosition_version バージョン値が存在するセル座標
	 * @return バージョン値が正常か(ブランクでなく、テンプレートとインポートのバージョン値が一致しているか)
	 * @throws Exception
	 */
	private boolean validateImportVersion(String importVersion, String lang, String cellPosition_version) throws Exception{

		ZipSecureFile.setMinInflateRatio(0.001); // 読み込み対象にできるExcelファイルの圧縮率下限を変更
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
	 * インポートファイルのバージョンが最新か
	 * @param importHeader インポートExcelが持つLCのヘッダセル値
	 * @param lang 言語
	 * @param cellPosition_LCHeader LCのヘッダが存在するセル座標
	 * @return LCのヘッダがテンプレートと一致しているか(読込ファイルがテンプレートと同一フォーマットか)
	 * @throws Exception
	 */
	//*
	private boolean validateLCHeader(String importHeader, String lang, String cellPosition_LCHeader) throws Exception{

		ZipSecureFile.setMinInflateRatio(0.001); // 読み込み対象にできるExcelファイルの圧縮率下限を変更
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
