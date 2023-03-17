package jp.co.muratec.Util.service.ApachePOI;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.math.BigDecimal;
import java.util.Date;

import java.text.SimpleDateFormat;

import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellType;
import org.apache.poi.ss.usermodel.CellValue;
import org.apache.poi.ss.usermodel.CreationHelper;
import org.apache.poi.ss.usermodel.FormulaEvaluator;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.usermodel.WorkbookFactory;
import org.apache.poi.ss.usermodel.DateUtil;
import org.apache.poi.ss.usermodel.FormulaError;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.ss.util.CellReference;
import org.apache.poi.ss.usermodel.DataFormatter;

import java.io.File;
import java.io.FileNotFoundException;
import java.io.ByteArrayOutputStream;
import java.io.FileInputStream;
import java.io.InputStream;


public class ReadExcelUtil {
	
	// logger定義
	Logger logger = LoggerFactory.getLogger(getClass().getName());



/*////////////////////////////////////////////////////////////////////////////////////
//ブック取得
////////////////////////////////////////////////////////////////////////////////////*/

	/**
	 * ブック取得
	 * @param file 対象ブック
	 * @return 対象ブックのオブジェクト
	 * @throws Exception ブックを開けなかった場合
	 */
	public static Workbook getWorkbook(File file) throws Exception{
		return WorkbookFactory.create(file);
	}
	/**
	 * ブック取得
	 * @param stream 対象ブック
	 * @return 対象ブックのオブジェクト
	 * @throws Exception ブックを開けなかった場合
	 */
	public static Workbook getWorkbook(InputStream stream) throws Exception{
		return WorkbookFactory.create(stream);
	}
	/**
	 * ブック取得
	 * @param filePath 対象ブック
	 * @return 対象ブックのオブジェクト
	 * @throws Exception ブックを開けなかった場合
	 * @throws FileNotFoundException ブックが存在しない場合
	 */
	public static Workbook getWorkbook(String filePath) throws Exception{
		File file = new File(filePath);
		if(!file.exists()){
			throw new FileNotFoundException();
		}
		return WorkbookFactory.create(new FileInputStream(filePath));
	}

	/**
	 * ワークブックをbyte配列に変換
	 * @param workbook 対象ブック
	 * @return byte配列化された対象ブック
	 * @throws Exception byte配列化に失敗した場合
	 */
	public static byte[] toByteArray(Workbook workbook) throws Exception{
		try (final ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
			workbook.write(baos);
			return baos.toByteArray();
		} catch (Exception e) {
			throw e;
		}
	}

/*////////////////////////////////////////////////////////////////////////////////////
//シート操作
////////////////////////////////////////////////////////////////////////////////////*/

	/**
	 * シート取得(シートインデックス番号指定)
	 * @param book 対象ブック
	 * @param sheetIndex 対象シート番号(0スタート)
	 * @return 対象シートのオブジェクト
	 */
	public static Sheet getSheet(Workbook workbook, int sheetIndex) {
		return workbook.getSheetAt(sheetIndex);
	}

	/**
	 * シート取得(シート名指定)
	 * @param book 対象ブック
	 * @param sheetName 対象シート名
	 * @return 対象シートのオブジェクト
	 */
	public static Sheet getSheet(Workbook workbook, String sheetName) {
		return workbook.getSheet(sheetName);
	}

/*////////////////////////////////////////////////////////////////////////////////////
//セル取得
////////////////////////////////////////////////////////////////////////////////////*/

	/**
	 * セル取得(A1形式)
	 * @param sheet 対象シート
	 * @param strCol 対象列番号(アルファベット)
	 * @param rowIndex 対象行番号(数値)
	 * @return 対象セルのオブジェクト
	 */
	public static Cell getCell(Sheet sheet, String strCol, int rowIndex) throws Exception{
		return getCell(sheet,strCol + rowIndex);
	}
	/**
	 * セル取得(A1形式)
	 * @param sheet 対象シート
	 * @param position 対象セル座標(A1形式)
	 * @return 対象セルのオブジェクト
	 */
	public static Cell getCell(Sheet sheet, String position) throws Exception{
		CellReference reference = new CellReference(position); // A1形式
		Row row = sheet.getRow(reference.getRow());
		if(row == null){
			row = sheet.createRow(reference.getRow());
		}
		Cell cell = row.getCell(reference.getCol());
		if(cell == null){
			cell = row.createCell(reference.getCol());
		}

		return cell;
	}
	
	/**
	 * セル取得(R1C1形式)
	 * @param sheet 対象シート
	 * @param rowIndex 行座標
	 * @param columnIndex 列座標
	 * @return 対象セルのオブジェクト
	 */
	public static Cell getCell(Sheet sheet, int rowIndex, int columnIndex) throws Exception{
		Row row = sheet.getRow(rowIndex);
		if(row == null){
			row = sheet.createRow(rowIndex);
		}
		Cell cell = row.getCell(columnIndex);
		if(cell == null){
			cell = row.createCell(columnIndex);
		}
		return cell;
	}

/*////////////////////////////////////////////////////////////////////////////////////
//セル値の読取
////////////////////////////////////////////////////////////////////////////////////*/

	/**
	 * セルの値(表示内容)を各書式設定に則り取得する
	 * @param cell 対象セル
	 * @return セルの値(表示内容)
	 * @throws Exception セルの値(表示内容)の取得に失敗した場合
	 */
	public static String getStringText(Cell cell) throws Exception{
		DataFormatter formatter = new DataFormatter();
		return  formatter.formatCellValue(cell);
	}



	/**
	 * セルの値を各書式設定に則り取得(null置換および有効数字部の削除)
	 * @param cell 対象セル
	 * @return セルの値
	 * @throws Exception セルの値の取得に失敗した場合
	 */
	public static String getCheckedStringValue(Cell cell) throws Exception{
		String str = getStringValue(cell);
		return CheckCellString(str);		
	}

	/**
	 * セルの値を各書式設定に則り取得する
	 * @param cell 対象セル
	 * @return セルの値
	 * @throws Exception セルの値の取得に失敗した場合
	 */
	public static String getStringValue(Cell cell) throws Exception{
		if (cell == null) {
			return "";
		}
		//String cellStr;
		switch (cell.getCellType()) {
			case BLANK :
				//return getStringRangeValue(cell);
				return "";

			case BOOLEAN :
				return Boolean.toString(cell.getBooleanCellValue());

			 case ERROR :
			 	//return cell.getStringCellValue();
				 byte errorCode = cell.getErrorCellValue();
				 FormulaError error = FormulaError.forInt(errorCode);
				 return error.getString();

			case FORMULA :
				return getStringFormulaValue(cell);

			case NUMERIC :
				if (DateUtil.isCellDateFormatted(cell)) {
					double value = cell.getNumericCellValue();
					Date dt = DateUtil.getJavaDate(value);
					return new SimpleDateFormat("yyyy/MM/dd HH:mm:ss").format(dt);
				}else {
					return BigDecimal.valueOf(cell.getNumericCellValue()).toPlainString();
				}

			case STRING :			
				return cell.getStringCellValue();
				
			default: //_NONE
				//System.out.println(cell.getCellType());
				return "";
		}

	}
	/**
	 * セルの数式を計算し、Stringとして取得する
	 * @param cell 対象セル
	 * @return セルの値
	 * @throws Exception 書式設定がFORMULA(数式)でない場合、またはセルの値の取得に失敗した場合
	 */
	public static String getStringFormulaValue(Cell cell) throws Exception{

		assert cell.getCellType() == CellType.FORMULA;

		Workbook book = cell.getSheet().getWorkbook();
		CreationHelper helper = book.getCreationHelper();
		FormulaEvaluator evaluator = helper.createFormulaEvaluator();
		CellValue value = evaluator.evaluate(cell);
		switch (value.getCellType()) {
		case STRING :
			return value.getStringValue();
		case NUMERIC :
			return Double.toString(value.getNumberValue());
		case BOOLEAN :
			return Boolean.toString(value.getBooleanValue());
		default :
			//System.out.println(value.getCellType());
			return "";
		}
	}

	/**
	 * 取得したセル内容の置換
	 * @param str セルから取得した文字列
	 * @return チェック処理適用後の文字列(
	 * null→""(ブランク), 
	 * "n.0"→"n"(整数化),
	 * "n.m"→"n.m"(小数を持つ場合はそのまま), 
	 * その他→元値
	 * )
	 * @throws Exception
	 */
	public static String CheckCellString(String str){
		if(str == null){
			str = "";
		}else{
			try{
				double _dbl = Double.parseDouble(str);
				long _intnum = (long)_dbl;
				if(_dbl == (double)_intnum){//同値=最初から整数値
					str = String.valueOf(_intnum);
				}
			}catch(Exception e){
				//double型への変換失敗＝文字列
			}
		}
		return str;
	}
	
	// 結合セルの左上のセルの値を、Stringとして取得
/*
//自分自身のセルを参照し続ける再帰ループに入るため、修正まで使用不可
	public static String getStringRangeValue(Cell cell)throws Exception {
		int rowIndex = cell.getRowIndex();
		int columnIndex = cell.getColumnIndex();

		Sheet sheet = cell.getSheet();
		int size = sheet.getNumMergedRegions();
		for (int i = 0; i < size; i++) {
			CellRangeAddress range = sheet.getMergedRegion(i);
            System.out.println(i+"番目："+range.formatAsString());
			if (range.isInRange(rowIndex, columnIndex)) {
				Cell firstCell = getCell(sheet, range.getFirstRow(), range.getFirstColumn()); // 左上のセルを取得
				
				//logger.error(sheet+" : " + range.getFirstRow() + " : " + range.getFirstColumn());
				return getStringValue(firstCell);
			}
		}
		return null;
	}
//*/


}