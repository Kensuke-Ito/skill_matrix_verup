package jp.co.muratec.domain.importExcel;

import org.springframework.web.multipart.MultipartFile;

import lombok.Data;

@Data
public class UploadReq {
	
	private MultipartFile file;
	private String ext;
}
