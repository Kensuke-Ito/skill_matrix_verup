package jp.co.muratec.Util.service.ApachePOI;

import java.util.Base64;
import java.net.URLEncoder;

import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.ConditionalFormatting;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.SheetConditionalFormatting;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;



public class WriteExcelUtil {

	private WriteExcelUtil() {
	}

	/**
	 * 新規ブック作成
	 * @return 新規ブックのオブジェクト
	 * @throws Exception ブックを作成できなかった場合
	 */
	public static Workbook createWorkbook() throws Exception{
		return new XSSFWorkbook();
	}

	/**
	 * シートコピー
	 * 指定した名称のシートをコピーして、指定した名称のシートを生成
	 * @param workbook 対象ブック
	 * @param baseSheetName コピー元シート名
	 * @param nextSheetName コピー先シート名
	 * @return コピー先シートのオブジェクト
	 */
	public static Sheet copySheet(Workbook workbook, String baseSheetName, String nextSheetName) {
		Sheet sht = workbook.cloneSheet(workbook.getSheetIndex(baseSheetName));
		workbook.setSheetName(workbook.getSheetIndex(sht), nextSheetName);
		return sht;
	}

	/**
	 * 指定したシート名のシートを削除
	 * @param workbook 対象ブック
	 * @param sheetName 対象シート名
	 */
	public static void removeSheet(Workbook workbook, String sheetName) {
		workbook.removeSheetAt(workbook.getSheetIndex(sheetName));
	}

	/**
	 * 指定番号のシートを削除
	 * @param workbook 対象ブック
	 * @param sheetNo 対象シート番号
	 */
	public static void removeSheet(Workbook workbook, int sheetIndex) {
		workbook.removeSheetAt(sheetIndex);
	}


	/**
	 * シート名変更(指定した名称のシートをコピーして、指定した名称のシートを生成)
	 * @param workbook 対象ブック
	 * @param baseSheetName コピー元シート名
	 * @param nextSheetName コピー先シート名
	 * @return 名称変更されたシートのオブジェクト
	 */
	public static Sheet modifySheetName(Workbook workbook, String baseSheetName, String nextSheetName) {
		Sheet sht = ReadExcelUtil.getSheet(workbook, baseSheetName);
		workbook.setSheetName(workbook.getSheetIndex(sht), nextSheetName);
		return sht;
	}

	/**
	 * シートの条件付き書式を設定
	 */
	public static void conditionalFormat(Sheet sheet, int rowIndexFrom) {
		final SheetConditionalFormatting formatting = sheet.getSheetConditionalFormatting();
		for (int i = 0; i < formatting.getNumConditionalFormattings(); i++) {
			final ConditionalFormatting format = formatting.getConditionalFormattingAt(i);
			final CellRangeAddress[] ranges = format.getFormattingRanges();
			if (rowIndexFrom <= ranges[0].getFirstRow()) {
				for (int j = 0; j < ranges.length; j++) {
					ranges[j].setLastRow(sheet.getLastRowNum());
				}
				format.setFormattingRanges(ranges);
			}
		}
	}

	/**
	 * セルに値を書込
	 */
	public static void setCellValue(Sheet sheet, String strCol, int rowNo, String value) throws Exception{
		Cell cell = ReadExcelUtil.getCell(sheet, strCol, rowNo);
		cell.setCellValue(value);
	}
	/**
	 * セルに値を書込(書式設定付き)
	 * @param style 書式設定
	 */
	public static void setCellValue(Sheet sheet, String strCol, int rowNo, String value, CellStyle style) throws Exception{
		setCellValue(sheet, (strCol + rowNo), value, style);
	}
	/**
	 * セルに値を書込(書式設定付き)
	 * @param style 書式設定
	 */
	public static void setCellValue(Sheet sheet, String position, String value, CellStyle style) throws Exception{
		Cell cell = ReadExcelUtil.getCell(sheet, position);
		cell.setCellValue(value);
		cell.setCellStyle(style);
	}



	/**
	 * 指定ブックを、base64に変換
	 * @param workbook 対象ブック
	 * @return ブックをbase64化した文字列
	 */
	public static String excelConvert(Workbook book) throws Exception {
		String res = Base64.getEncoder().encodeToString(ReadExcelUtil.toByteArray(book));

		return URLEncoder.encode(res, "UTF-8");
	}

}