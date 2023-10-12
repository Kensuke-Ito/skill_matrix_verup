package jp.co.muratec.domain.exportAndImportSetSkill;

import java.util.List;

import lombok.Data;

@Data
public class ResponseImport {
	private List<String> fileNameSucces;
	private List<String> fileNameFail;
	private List<String> listErrorInfo;
	
}
