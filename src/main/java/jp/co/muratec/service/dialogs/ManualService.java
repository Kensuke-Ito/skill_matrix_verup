package jp.co.muratec.service.dialogs;

import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.URI;
import java.net.URL;
import java.net.URLConnection;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.apache.tomcat.util.http.fileupload.FileUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.web.client.RestTemplateBuilder;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.*;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.ByteArrayHttpMessageConverter;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RequestCallback;
import org.springframework.web.client.ResponseExtractor;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import jp.co.muratec.Util.service.DecodeTextUtil;
import jp.co.muratec.Util.service.FolderFileUtil;
import jp.co.muratec.Util.service.ValidateURL;
import jp.co.muratec.Util.domain.programIdEnum;
import jp.co.muratec.Util.service.responseDefineUtil;
import jp.co.muratec.domain.dialogs.manual.ManualDataDomain;
import jp.co.muratec.mapper.dialogs.ManualMapper;
import jp.co.muratec.service.ServiceBase;

@Service
@Transactional
public class ManualService extends ServiceBase {

	@Autowired
	ManualMapper manualMapper;

	/** アップロード先フォルダ(外部設定値) */
	@Value("${ManageManual.UploadFolder}")
	String _UploadFolder;

	String UploadFolder() {
		return DecodeTextUtil.decodeProperties(_UploadFolder);
	}
	// String UploadFolder(){ return _UploadFolder;}

	private String getProgramId() {
		return programIdEnum.CSG_MNG.name();
	}

	public List<ManualDataDomain> getList(int skillCode, String lang) throws Exception {
		return manualMapper.getList(skillCode, lang);
	}

	//////////////////////////////////// ファイルダウンロード////////////////////////////////////

//	public HttpServletResponse downloadManual(HttpServletResponse response, // 必須
//			int skillCode, String lang, int FileSeqNo) throws Exception {
//		String filename = manualMapper.getFilename(skillCode, lang, FileSeqNo);
//		assert filename != null;
//		FolderFileUtil util = new FolderFileUtil();
//
//		String filePath = util.pathCombine(UploadFolder(), String.valueOf(skillCode), lang, filename);
//		return getFileEntity(response, filePath);
//	}
//
//	private HttpServletResponse getFileEntity(HttpServletResponse response, // 必須
//			String targetFilePath) throws Exception {
//		File file = new File(targetFilePath);
//
//		if (!file.exists()) {
//			throw new FileNotFoundException();
//		}
//		responseDefineUtil rd = new responseDefineUtil();
//		response = rd.fileResponseDefine(response, file.getName());
//		Files.copy(file.toPath(), response.getOutputStream());
//
//		return response;
//	}

//	public void downloadVideoManual(int skillCode, String lang, int FileSeqNo) throws Exception {
//		String filename = manualMapper.getFilename(skillCode, lang, FileSeqNo);
//		assert filename != null;
//		FolderFileUtil util = new FolderFileUtil();
//		// String checkURL = filename.substring(0, 7);
//		// if(checkURL.equals("http://") || checkURL.equals("https://") ) {
//		File f = new File(filename);
//		 try {
//			   RestTemplate restTemplate = new RestTemplate();
//			   String tmp = f.getName();
//	           HttpHeaders headers = new HttpHeaders();
//	           headers.setAccept(Arrays.asList(MediaType.APPLICATION_OCTET_STREAM));
//	           HttpEntity<String> entity = new HttpEntity<>(headers);
//	           ResponseEntity<byte[]> response = restTemplate.exchange(filename, HttpMethod.GET, entity, byte[].class);
//	        
//	           String home = System.getProperty("user.home");
//	           BufferedOutputStream uploadFileStream = new BufferedOutputStream(new FileOutputStream(home + "/Downloads/" + f.getName()));
//	           //FileOutputStream uploadFileStream = new FileOutputStream( f.getName());
//	           uploadFileStream.write(response.getBody());
//	           //Files.write(Paths.get("C:/Users/thanhvd/Downloads/" + f.getName()), response.getBody());
//	           uploadFileStream.flush();
//	           uploadFileStream.close();
//
//	       }catch (Exception e){
//	           e.printStackTrace();
//	       }
//	}

	//////////////////////////////////// ファイルアップロード////////////////////////////////////

	public List<ManualDataDomain> UploadManual(String manualName,String manualUrl, int skillCode, String lang, String userId)
			throws Exception {
		//assert manualFile != null;

		// ファイル実体のアップロード処理
		//FolderFileUtil util = new FolderFileUtil();

//		String fileName = manualFile.getOriginalFilename();
//		String filePath = util.pathCombine(UploadFolder(), String.valueOf(skillCode), lang, fileName);

//		boolean existsFile = new File(filePath).exists();
//		util.saveFile(filePath, manualFile, true); // DB更新よりファイル操作を優先
//
//		// アップロードしたファイル情報のDB反映
//		if (existsFile) {
//			// 既存ファイルに対する更新処置
//			manualMapper.reviseManual(skillCode, lang, fileName, userId, getProgramId());
//		} else {
//			manualMapper.addManual(skillCode, lang, fileName, userId, getProgramId());
//		}
		
		manualMapper.addManual(skillCode, lang, manualName,manualUrl, userId, getProgramId());
		
		return getList(skillCode, lang);
	}

	///////////////////////////////////// Upload Video Manual //////////////////////
//	public List<ManualDataDomain> uploadVideoManual(String fileName, int skillCode, String lang, String userId)
//			throws Exception {
//		// assert fileName != null;
//
//		// ファイル実体のアップロード処理
//		FolderFileUtil util = new FolderFileUtil();
//		ValidateURL checkUrl = new ValidateURL();
//		URL url = new URL(fileName);
//		if (checkUrl.decideProtocol(url)) {
//			// File f = new File(fileName);
//			// String fileName = manualFile.getOriginalFilename();
//			String filePath = util.pathCombine(UploadFolder(), String.valueOf(skillCode), lang, fileName);
//			// boolean existsFile = new File(filePath).exists();
//			// util.saveVideo(filePath, fileName, true); //DB更新よりファイル操作を優先
//
//			// アップロードしたファイル情報のDB反映
//			// if(existsFile){
//			// 既存ファイルに対する更新処置
//			// manualMapper.reviseManual(skillCode, lang, fileName, userId,
//			// getProgramId());
//			// }else{
//			manualMapper.addManual(skillCode, lang, fileName, userId, getProgramId());
//			// }
//		} else {
//			File f = new File(fileName);
//
//			// String fileName = manualFile.getOriginalFilename();
//			String filePath = util.pathCombine(UploadFolder(), String.valueOf(skillCode), lang, f.getName());
//
//			boolean existsFile = new File(filePath).exists();
//			util.copyFile(filePath, fileName, true); // DB更新よりファイル操作を優先
//
//			// アップロードしたファイル情報のDB反映
//			 if(existsFile){
//			// 既存ファイルに対する更新処置
//			 manualMapper.reviseManual(skillCode, lang, f.getName(), userId,
//			 getProgramId());
//			 }else{
//			manualMapper.addManual(skillCode, lang, f.getName(), userId, getProgramId());
//			 }
//
//		}
//
//		return getList(skillCode, lang);
//	}

	//////////////////////////////////// ファイル削除////////////////////////////////////
	public List<ManualDataDomain> DeleteManual(int skillCode, String lang, Long manualSeq, String userId)
			throws Exception {

		manualMapper.removeManual(skillCode, lang, manualSeq, userId, getProgramId());

		return getList(skillCode, lang);
	}
}
