package jp.co.muratec.domain.checker.export;

import java.util.List;

import lombok.Data;

@Data
public class FileDataDomain {
	public String fileName;
	public List<String> dataRows;

	public FileDataDomain(
		String _fileName,
		List<String> _dataRows
	){
		this.fileName = _fileName;
		this.dataRows = _dataRows;
	}
}
