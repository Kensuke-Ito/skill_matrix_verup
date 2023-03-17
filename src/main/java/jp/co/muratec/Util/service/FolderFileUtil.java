package jp.co.muratec.Util.service;

import java.io.File;
import java.io.FileInputStream;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.ResourceLoader;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.util.FileCopyUtils;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import jp.co.muratec.Util.domain.UsedFileNameException;
import jp.co.muratec.Util.service.responseDefineUtil;

import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.BufferedReader;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.URL;
import java.net.URLConnection;
import java.util.Arrays;


import javax.servlet.http.HttpServletResponse;

import java.io.FileNotFoundException;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;

public class FolderFileUtil {

	// logger定義
	Logger logger = LoggerFactory.getLogger(getClass().getName());
    
	/**
	 * 引数として当たられた文字列をフォルダ・ファイルパスとして結合
     * 結合は引数として与えた順に行う
	 * @param fragments 対象フォルダパス
	**/
	
	@Autowired
	ResourceLoader resourceLoader;
	
	public String pathCombine(String... fragments){
		final String pathSeparator = "\\";

        StringBuilder sb = new StringBuilder();
        for (String fragment : fragments) {
			sb.append(pathSeparator);
			sb.append(fragment);
        }
		return sb.toString();
    }
    


    /**
	 * フォルダ作成
	 * @param newFolderPath 対象フォルダパス
	**/
	public void createFolder(
		String newFolderPath
	) throws Exception{
		File newFolder = new File(newFolderPath);
		if(newFolder.exists()){
			logger.error("this folderName is used : " + newFolder.getName());
			throw new UsedFileNameException();
		}else{
			newFolder.mkdirs();
		}
	}

	/**
	 * フォルダ名変更
	 * @param beforeFolderPath 変更前フォルダパス
	 * @param afterFolderPath 変更後フォルダパス
	**/
	public void renameFolder(
		String beforeFolderPath,
		String afterFolderPath
	) throws Exception{
		File beforeFolder = new File(beforeFolderPath);
		File afterFolder = new File(afterFolderPath);
		if(!beforeFolder.exists()){
			logger.error("target folder is not found : " + beforeFolder.getName());
			throw new FileNotFoundException();
		}
		if(afterFolder.exists()){
			logger.error("this folderName is used : " + afterFolder.getName());
			throw new UsedFileNameException();
		}

		beforeFolder.renameTo(afterFolder);
    }
    

	/**
	 * フォルダ内のファイルとサブフォルダを全削除
	 * @param targetFolderPath 対象フォルダパス
	 */
	public void deleteFolder(
		String targetFolderPath
	) throws Exception{
		File targetFolder = new File(targetFolderPath);
		if(targetFolder.exists()){
			deleteFiles(targetFolder,true);
		}else{
			logger.error("target Folder is not found : " + targetFolder.getName());
			throw new FileNotFoundException();
		}
	}

	/**
	 * フォルダ内のファイルとサブフォルダを再帰的に全削除
	 * @param targetFolder 対象フォルダ
	 * @param deleteOwn targetFolderも消すか？
	 */
    private void deleteFiles(
		File targetFolder,
		boolean deleteOwn
	) throws Exception{
		String files[]= targetFolder.list();

		for (String file : files) {
			File tmp = new File(targetFolder, file);
			if(tmp.isDirectory()){
				deleteFiles(tmp,true);
				tmp.delete();
			}else{
				tmp.delete();
			}
		}
		if (deleteOwn) targetFolder.delete();
    }
    
	/**
	 * ファイル名変更
	 * @param beforeFilePath 変更前ファイルパス
	 * @param afterFilePath 変更後ファイルパス
	**/
	public void renameFile(
		String beforeFilePath,
		String afterFilePath
	) throws Exception{
		File beforeFile = new File(beforeFilePath);
		File afterFile = new File(afterFilePath);
		if(!beforeFile.exists()){
			logger.error("target file is not found : " + beforeFile.getName());
			throw new FileNotFoundException();
		}
		if(afterFile.exists()){
			logger.error("this fileName is used : " + afterFile.getName());
			throw new UsedFileNameException();
		}

		beforeFile.renameTo(afterFile);
    }


	/**
	 * ファイルを削除
	 * @param targetFilePath 対象ファイルパス
	 */
	public void deleteFile(
		String targetFilePath
	) throws Exception{
		File targetFile = new File(targetFilePath);
		if(targetFile.exists()){
            targetFile.delete();
		}else{
			logger.error("target file is not found : " + targetFile.getName());
			throw new FileNotFoundException();
		}
	}
    
	/**
	 * ファイルアップロード：指定されたファイルを、指定された場所に保存する。
	 * 同名ファイルが存在する場合はエラーとする。
	 * @param targetFolderPath 保存先パス（ファイル名までを含む）
     * @param FileData 保存対象ファイル 
	 */
    public void saveFile(
        String targetFolderPath,
        MultipartFile FileData
    ) throws Exception {
		saveFile(targetFolderPath, FileData, false);
    }


	/**
	 * ファイルアップロード：指定されたファイルを、指定された場所に保存する
	 * @param targetFolderPath 保存先パス（ファイル名までを含む）
     * @param FileData 保存対象ファイル 
	 * @param canOverwrite ファイルを上書きしてよいか？
	 */
    public void saveFile(
        String targetFolderPath,
        MultipartFile FileData,
		boolean canOverwrite
    ) throws Exception {
        File TgtFile = new File(targetFolderPath);
		
		//保存先フォルダが無ければ作成
		if(!TgtFile.getParentFile().exists()){
			createFolder(TgtFile.getParent());
		}
		
        if(TgtFile.exists() == false || canOverwrite) {
            //同名ファイルが存在しない場合、またはファイル上書きが許可されている場合
            
            byte[] FileBytes = FileData.getBytes();
			try (
				BufferedOutputStream uploadFileStream = new BufferedOutputStream(new FileOutputStream(TgtFile));
			) {
				uploadFileStream.write(FileBytes);
			} catch (Exception e) {
				throw e;
			}
        }else {
            //存在する場合
			logger.error("this fileName is used : " + TgtFile.getName());
			throw new UsedFileNameException();
        }
    }
    
//    public HttpServletResponse saveVideo(
//            HttpServletResponse response,
//            String targetFolderPath
//        ) throws Exception {
//            File TgtFile = new File(targetFolderPath);
//            RestTemplate restTemplate = new RestTemplate();
//    		//保存先フォルダが無ければ作成
//   
//            	HttpHeaders headers = new HttpHeaders();
//                headers.setAccept(Arrays.asList(MediaType.APPLICATION_OCTET_STREAM));
//
//                HttpEntity<String> entity = new HttpEntity<String>(headers);
//
//                ResponseEntity<byte[]> res = restTemplate.exchange(
//                		targetFolderPath,
//                        HttpMethod.GET, entity, byte[].class);
////    			
//    			responseDefineUtil rd = new responseDefineUtil();
//    			response = rd.fileResponseDefine(response, TgtFile.getName());
//    			String tem = TgtFile.getName();
//    			Files.write(Paths.get(tem), res.getBody());
//    			
//    			return response;
//        }
    
    public void copyFile(
            String targetFolderPath,
            String url,
    		boolean canOverwrite
        ) throws Exception {
            File TgtFile = new File(targetFolderPath);
    		//保存先フォルダが無ければ作成
    		if(!TgtFile.getParentFile().exists()){
    			createFolder(TgtFile.getParent());
    		}
            if(TgtFile.exists() == false || canOverwrite) {
            	try {   
            		URL ul = new URL(url);
            		URLConnection urlc = ul.openConnection();
            		InputStream is = urlc.getInputStream();
            		//BufferedInputStream bin = new BufferedInputStream(new FileInputStream(url));
					BufferedInputStream bin = new BufferedInputStream(is);
            		BufferedOutputStream uploadFileStream = new BufferedOutputStream(new FileOutputStream(TgtFile));
            		byte[] buf = new byte[1024]; 
            		int bytesRead; 
            		while ((bytesRead = bin.read(buf)) > 0) {
            			uploadFileStream.write(buf, 0, bytesRead);         		
            		 }
            		//bin.close();
            		uploadFileStream.close();
            	}catch(Exception e) {
            			 throw e;
            		 }
            	
            }else {
                //存在する場合
    			logger.error("this fileName is used : " + TgtFile.getName());
    			throw new UsedFileNameException();
            }
        }

}