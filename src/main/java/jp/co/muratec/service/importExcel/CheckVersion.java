package jp.co.muratec.service.importExcel;

import java.io.File;
import org.apache.commons.io.FileUtils;
import java.io.InputStream;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;

import org.apache.poi.openxml4j.exceptions.InvalidFormatException;
import org.apache.poi.ss.util.CellReference;
import org.apache.poi.xssf.usermodel.XSSFCell;
import org.apache.poi.xssf.usermodel.XSSFRow;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;
import org.springframework.util.ResourceUtils;
import org.springframework.core.io.ClassPathResource;

import jp.co.muratec.common.CollaboConst;
import jp.co.muratec.domain.importExcel.UploadReq;

@Service
public class CheckVersion {
	
	public Integer checkVersion(UploadReq importRequest,Integer parentMasterId) throws Exception{
		Integer valueCheck = 0;
		String verTemp = new String();
		String verUpload = new String();
		
		if(parentMasterId == 0) {
			 verTemp = getVersion(importRequest.getFile().getInputStream(),"AA1");
			 verUpload = getVersionTemp(CollaboConst.TEMPLATE_XLSX_FILE_PATH_MASTER_1,"AA1");
			if(verTemp != null && verTemp.equals(verUpload)) {
				valueCheck = 1; 
				return valueCheck;// equals
			}else {
				return valueCheck;
			}
		}
		if(parentMasterId == 1) {
			 verTemp = getVersion(importRequest.getFile().getInputStream(),"G1");
			 verUpload = getVersionTemp(CollaboConst.TEMPLATE_XLSX_FILE_PATH_MASTER_2,"G1");
			if(verTemp != null && verTemp.equals(verUpload)) {
				valueCheck = 1; 
				return valueCheck;// equals
			}else {
				return valueCheck;
			}
		}
		if(parentMasterId == 2) {
			 verTemp = getVersion(importRequest.getFile().getInputStream(),"F1");
			 verUpload = getVersionTemp(CollaboConst.TEMPLATE_XLSX_FILE_PATH_MASTER_3,"F1");
			if(verTemp != null && verTemp.equals(verUpload)) {
				valueCheck = 1; 
				return valueCheck;// equals
			}else {
				return valueCheck;
			}
		}
		if(parentMasterId == 3) {
			 verTemp = getVersion(importRequest.getFile().getInputStream(),"I1");
			 verUpload = getVersionTemp(CollaboConst.TEMPLATE_XLSX_FILE_PATH_MASTER_4,"I1");
			if(verTemp != null && verTemp.equals(verUpload)) {
				valueCheck = 1; 
				return valueCheck;// equals
			}else {
				return valueCheck;
			}
		}
		if(parentMasterId == 4) {
			 verTemp = getVersion(importRequest.getFile().getInputStream(),"F1");
			 verUpload = getVersionTemp(CollaboConst.TEMPLATE_XLSX_FILE_PATH_MASTER_5,"F1");
			if(verTemp != null && verTemp.equals(verUpload)) {
				valueCheck = 1; 
				return valueCheck;// equals
			}else {
				return valueCheck;
			}
		}
		if(parentMasterId == 5) {
			 verTemp = getVersion(importRequest.getFile().getInputStream(),"J1");
			 verUpload = getVersionTemp(CollaboConst.TEMPLATE_XLSX_FILE_PATH_MASTER_6,"J1");
			if(verTemp != null && verTemp.equals(verUpload)) {
				valueCheck = 1; 
				return valueCheck;// equals
			}else {
				return valueCheck;
			}
		}
		if(parentMasterId == 6) {
			 verTemp = getVersion(importRequest.getFile().getInputStream(),"J1");
			 verUpload = getVersionTemp(CollaboConst.TEMPLATE_XLSX_FILE_PATH_MASTER_7,"J1");
			if(verTemp != null && verTemp.equals(verUpload)) {
				valueCheck = 1; 
				return valueCheck;// equals
			}else {
				return valueCheck;
			}
		}

		return valueCheck;
	}
	
	public String getVersion(InputStream file,String cellName) throws IOException{
		XSSFWorkbook wb = new XSSFWorkbook(file);
		XSSFSheet sheet;
		CellReference cellReference;
		String value = "";
		try {
			sheet = wb.getSheetAt(0);
			cellReference = new CellReference(cellName); 
			XSSFRow row = sheet.getRow(cellReference.getRow());
			XSSFCell cell = row.getCell(cellReference.getCol());
			//CellType cellType = cell.getCellType();
			 value = String.valueOf(cell.getNumericCellValue());
			 return value;
		}
		catch(Exception e) {
			return value;
		}
		finally {
		   wb.close();  
		}
		
	}
	public String getVersionTemp(String temp,String cellName) throws InvalidFormatException, IOException {
		File file;
		// file = ResourceUtils.getFile(temp);
        InputStream fileRoot = new ClassPathResource(pathFile).getInputStream();
        File file = new File(pathFile);
        FileUtils.copyInputStreamToFile(fileRoot, file);

		InputStream inputStream = new FileInputStream(file);
		String verUpload = getVersion(inputStream,cellName);
		return verUpload;
	}
}
