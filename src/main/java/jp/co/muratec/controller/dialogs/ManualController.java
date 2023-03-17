package jp.co.muratec.controller.dialogs;

import java.util.List;
import javax.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import io.swagger.annotations.Api;
import io.swagger.annotations.ApiOperation;
import io.swagger.annotations.ApiParam;
import jp.co.muratec.domain.dialogs.manual.ManualDataDomain;
import jp.co.muratec.service.dialogs.ManualService;
import lombok.AllArgsConstructor;
import lombok.Data;

@Api(tags = {"#マニュアル"}, description = " ")
@RestController
public class ManualController {
    
    @Autowired
	private ManualService manualService;
	
	//検索結果データ
	@Data
	@AllArgsConstructor
	class ManualDataResponse{
		List<ManualDataDomain> data;
	}
    @ApiOperation(
        value = "マニュアル一覧取得", 
        notes = "【STEP2】(新規)選択したスキル項目・言語に対応するマニュアルファイルの一覧を取得します。<br>",
        tags = {"!!STEP2"}
    )
	@GetMapping("/api/dialogs/manual/getList")
	ResponseEntity<ManualDataResponse> getList(
		@RequestParam("skillCode") int skillCode,
		@RequestParam("lang") String lang
	) throws Exception{

		return ResponseEntity.ok(
			new ManualDataResponse(
				manualService.getList(skillCode, lang)
		));
	}

//
//    @ApiOperation(
//        value = "マニュアルファイル_ダウンロード", 
//        notes = "【STEP2】(新規)指定されたマニュアルファイルをダウンロードします。<br>" +
//				"swaggerからはファイルダウンロードできない？(検証不十分)",
//        tags = {"!!STEP2", "ファイル入出力"}
//    )
//    @PostMapping(value = "/api/dialogs/manual/download", consumes = MediaType.APPLICATION_JSON_VALUE)
//    void downloadManual(
//        HttpServletResponse response, //必須
//		@RequestParam("skillCode") int skillCode,
//		@RequestParam("lang") String lang,
//		@RequestParam("FileSeqNo") int FileSeqNo
//	) throws Exception {
//		response = manualService.downloadManual(response, skillCode, lang, FileSeqNo);
//    }
//    
//    @ApiOperation(
//            value = "マニュアルファイル_ダウンロード", 
//            notes = "【STEP2】(新規)指定されたマニュアルファイルをダウンロードします。<br>" +
//    				"swaggerからはファイルダウンロードできない？(検証不十分)",
//            tags = {"!!STEP2", "ファイル入出力"}
//        )
//        @PostMapping(value = "/api/dialogs/manual/downloadvideo", consumes = MediaType.APPLICATION_JSON_VALUE)
//        void downloadVideoManual(
//            //HttpServletResponse response, //必須
//    		@RequestParam("skillCode") int skillCode,
//    		@RequestParam("lang") String lang,
//    		@RequestParam("FileSeqNo") int FileSeqNo
//    	) throws Exception {
//    	manualService.downloadVideoManual(skillCode, lang, FileSeqNo);
//        }

    @ApiOperation(
        value = "マニュアルファイル_アップロード", 
        notes = "【STEP2】(新規)指定されたマニュアルファイルをアップロードします。",
        tags = {"!!STEP2", "ファイル入出力", "データベース更新"}
    )
	@PostMapping("/api/dialogs/manual/upload")
	ResponseEntity<ManualDataResponse> uploadManual(
		@ApiParam(value = "ファイル(stringではない)", required = true) 
		@RequestParam("manualName") String manualName,
		@RequestParam("manualUrl") String manualUrl,
		@RequestParam("skillCode") int skillCode,
		@RequestParam("lang") String lang,
		@RequestParam("userId") String userId
	) throws Exception 
	{
		return ResponseEntity.ok(new ManualDataResponse(
			manualService.UploadManual(manualName,manualUrl, skillCode, lang, userId)
		));
	}
    
    
//    // APi upload video manual
//    @ApiOperation(
//            value = "マニュアルファイル_アップロード", 
//            notes = "【STEP2】(新規)指定されたマニュアルファイルをアップロードします。",
//            tags = {"!!STEP2", "ファイル入出力", "データベース更新"}
//        )
//    	@PostMapping("/api/dialogs/manual/uploadVideo")
//    	ResponseEntity<ManualDataResponse> uploadVideoManual(
//    		@ApiParam(value = "ファイル(stringではない)", required = true) 
//    		@RequestParam("fileName") String fileName,
//    		@RequestParam("skillCode") int skillCode,
//    		@RequestParam("lang") String lang,
//    		@RequestParam("userId") String userId
//    	) throws Exception 
//    	{
//    		return ResponseEntity.ok(new ManualDataResponse(
//    			manualService.uploadVideoManual(fileName, skillCode, lang, userId)
//    		));
//    	}
//        

	@ApiOperation(
        value = "マニュアルファイル_削除", 
        notes = "【STEP2】(新規)指定されたマニュアルファイルを論理削除します。",
        tags = {"!!STEP2", "データベース更新"}
    )
	@PostMapping("/api/dialogs/manual/delete")
	ResponseEntity<ManualDataResponse> deleteManual(
		@RequestParam("skillCode") int skillCode,
		@RequestParam("lang") String lang,
		@RequestParam("manualSeq") Long manualSeq,
		@RequestParam("targetUserId") String targetUserId
	) throws Exception 
	{
		return ResponseEntity.ok(new ManualDataResponse(
			manualService.DeleteManual(skillCode, lang, manualSeq, targetUserId)
		));
	}
}
