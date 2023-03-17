package jp.co.muratec.domain.importExcel;

import java.util.List;

import lombok.Data;

@Data
public class ResultImport {
	private List<InsertImportDomain> dataList;
	private ResponseDomain importResult;
}	
