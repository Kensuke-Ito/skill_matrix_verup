package jp.co.muratec.controller.skillEdit;

import lombok.AllArgsConstructor;
import lombok.Data;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import io.swagger.annotations.Api;
import io.swagger.annotations.ApiOperation;
import io.swagger.annotations.ApiParam;
import jp.co.muratec.domain.skillEdit.APIParam.EditedDataDomain;
import jp.co.muratec.domain.skillEdit.APIResult.*;
import jp.co.muratec.service.skillEdit.skillEditService;
import jp.co.muratec.service.skillEdit.skillEditIOService;


import jp.co.muratec.domain.skillEdit.IO.*;

/* 蛟倶ｺｺ繧ｹ繧ｭ繝ｫ蜈･蜉帙ョ繝ｼ繧ｿ逕ｻ髱｢ */
@Api(tags = {"#蛟倶ｺｺ繧ｹ繧ｭ繝ｫ蜈･蜉�"}, description = " ")
@RestController
public class UserSkillDataController {
    @Autowired
    private skillEditService skillEditService;
    @Autowired
    private skillEditIOService skillEditIOService;

/************************************* 繝�繝ｼ繧ｿ蜿門ｾ�  *************************************/
    //逕ｻ髱｢蛻晄悄陦ｨ遉ｺ逕ｨ繝�繝ｼ繧ｿ
    @Data
    @AllArgsConstructor
    class initialDataResponse{
        SkillEditInitialDomain initialData;
    }

    //////////蛟倶ｺｺ繧ｹ繧ｭ繝ｫ蜈･蜉帙ョ繝ｼ繧ｿ縲�蛻晄悄繝�繝ｼ繧ｿ蜿門ｾ�//////////
    @ApiOperation(
        value = "蛻晄悄繝�繝ｼ繧ｿ蜿門ｾ�", 
        notes = "謖�螳壹＆繧後◆繝ｦ繝ｼ繧ｶ縺ｮ諠�蝣ｱ縲∝ｹｴ蠎ｦ繝ｪ繧ｹ繝医�∬ｩ穂ｾ｡閠�繝ｪ繧ｹ繝医�∵ｩ溽ｨｮ荳�隕ｧ繧貞叙蠕励＠縺ｾ縺吶��<br>",
        tags = {"!STEP1"}
    )
    @GetMapping("/api/userSkill/getInitialData")
    ResponseEntity<initialDataResponse> getInitialData(
        @RequestParam("targetUserId") String targetUserId,
        @RequestParam("targetUserKind") int targetUserKind,
        @RequestParam("lang") String lang
    ) throws Exception 
    {
        return ResponseEntity.ok(new initialDataResponse(
            skillEditService.getInitialData(targetUserId,targetUserKind, lang)
        ));
    }

    

    //////////蛟倶ｺｺ繧ｹ繧ｭ繝ｫ蜈･蜉帙ョ繝ｼ繧ｿ縲�驕主悉蜿ら�ｧ_陦ｨ遉ｺ繝懊ち繝ｳ謚ｼ荳区凾逕ｨ//////////
    //繧ｰ繝ｪ繝�繝峨ョ繝ｼ繧ｿ
    @Data
    @AllArgsConstructor
    class modelListResponse{
        List<ModelsDomain> modelList;
    }
    //////////蛟倶ｺｺ繧ｹ繧ｭ繝ｫ蜈･蜉帙ョ繝ｼ繧ｿ縲�讖溽ｨｮ繝�繝ｼ繧ｿ蜿門ｾ�//////////
    @ApiOperation(
        value = "讖溽ｨｮ繝�繝ｼ繧ｿ蜿門ｾ�", 
        notes = "蟾ｦ繝壹う繝ｳ逕ｨ縺ｮ讖溽ｨｮ諠�蝣ｱ繧貞叙蠕励＠縺ｾ縺吶��<br>",
        tags = {"!STEP1"}
    )
    @GetMapping("/api/userSkill/getModelList")
    ResponseEntity<modelListResponse> getModelList(
        @RequestParam("targetUserId") String targetUserId,
        @RequestParam("year") int year,
        @RequestParam("lang") String lang
    ) throws Exception 
    {
        return ResponseEntity.ok(new modelListResponse(
            skillEditService.getModelList(targetUserId, year, lang)
        ));
    }

    //繧ｰ繝ｪ繝�繝峨ョ繝ｼ繧ｿ
    @Data
    @AllArgsConstructor
    class gridDataResponse{
        SkillEditModifyDomain data;
    }
    //////////蛟倶ｺｺ繧ｹ繧ｭ繝ｫ蜈･蜉帙ョ繝ｼ繧ｿ縲�荳ｭ螟ｮ繧ｰ繝ｪ繝�繝峨ョ繝ｼ繧ｿ蜿門ｾ�//////////
    @ApiOperation(
        value = "蛟倶ｺｺ繧ｹ繧ｭ繝ｫ蜈･蜉帙ョ繝ｼ繧ｿ(荳ｭ螟ｮ繧ｰ繝ｪ繝�繝�)蜿門ｾ�", 
        notes = "荳ｭ螟ｮ繧ｰ繝ｪ繝�繝峨↓陦ｨ遉ｺ縺吶ｋ繧ｹ繧ｭ繝ｫ繝�繝ｼ繧ｿ繧貞叙蠕励＠縺ｾ縺吶��<br>" +
                "縲心TEP2縲鯛蔵繝ｬ繧ｹ繝昴Φ繧ｹ縺ｫ繝医Ξ繝ｼ繝九Φ繧ｰ縺翫ｈ縺ｳ繝槭ル繝･繧｢繝ｫ莉ｶ謨ｰ縺瑚ｿｽ蜉�縺輔ｌ縺ｾ縺吶��<br>" +
				"竭｡蜀�驛ｨ蜃ｦ逅�螟画峩�ｼ亥ｯｾ雎｡諡�轤ｹ驛ｨ鄂ｲ縺瑚ｨｭ螳壹＆繧後※縺�繧九せ繧ｭ繝ｫ鬆�逶ｮ縺ｯ繝ｬ繝吶Ν險育ｮ励�ｮ蟇ｾ雎｡縺九ｉ髯､螟悶☆繧九ｈ縺�縺ｫ�ｼ�",
        tags = {"!!STEP2"}
    )
    @GetMapping("/api/userSkill/getData")
    ResponseEntity<gridDataResponse> getData(
        @RequestParam("targetUserId") String targetUserId,
        @RequestParam("year") int year,
        @RequestParam("LCCD") int LCCD,
        @RequestParam("CLSCD") int CLSCD,
        @RequestParam("MDLCD") int MDLCD,
        @RequestParam("lang") String lang
    ) throws Exception 
    {
        return ResponseEntity.ok(new gridDataResponse(
            skillEditService.getData(targetUserId, year, LCCD, CLSCD, MDLCD, lang)
        ));
    }


/************************************* Excel髢｢菫� *************************************/

    //繧ｨ繧ｯ繧ｹ繝昴�ｼ繝育畑(謌ｻ繧雁�､�ｼ喘ase64螟画鋤譁�蟄怜�励ョ繝ｼ繧ｿ)
    @Data
    @AllArgsConstructor
    class ExportResponse{
    	SkillEditDataExportExcel dataExport;
    }
    //////////蛟倶ｺｺ繧ｹ繧ｭ繝ｫ蜈･蜉帙ョ繝ｼ繧ｿ 繧ｨ繧ｯ繧ｹ繝昴�ｼ繝�//////////
    @ApiOperation(
        value = "蛟倶ｺｺ繧ｹ繧ｭ繝ｫ蜈･蜉帙ョ繝ｼ繧ｿ_繧ｨ繧ｯ繧ｹ繝昴�ｼ繝�(xlsx繝輔ぃ繧､繝ｫ縺ｮbase64繧ｨ繝ｳ繧ｳ繝ｼ繝峨ョ繝ｼ繧ｿ)", 
        notes = "謖�螳壹＆繧後◆繝ｦ繝ｼ繧ｶ縺ｮ諠�蝣ｱ縺翫ｈ縺ｳ荳ｭ螟ｮ繧ｰ繝ｪ繝�繝峨〒陦ｨ遉ｺ荳ｭ縺ｮ讖溽ｨｮ縺ｮ蛟倶ｺｺ繧ｹ繧ｭ繝ｫ蜈･蜉帙ョ繝ｼ繧ｿ繧貞叙蠕励＠縺ｾ縺吶��<br>"+
                "縲心TEP2縲大�ｺ蜉帛ｯｾ雎｡縺ｫ繝医Ξ繝ｼ繝九Φ繧ｰ蛻励♀繧医�ｳ繝槭ル繝･繧｢繝ｫ莉ｶ謨ｰ蛻励′霑ｽ蜉�縺輔ｌ縺ｾ縺吶��<br>" +
				"竭｡蜀�驛ｨ蜃ｦ逅�螟画峩�ｼ亥ｯｾ雎｡諡�轤ｹ驛ｨ鄂ｲ縺瑚ｨｭ螳壹＆繧後※縺�繧九せ繧ｭ繝ｫ鬆�逶ｮ縺ｯ繝ｬ繝吶Ν險育ｮ励�ｮ蟇ｾ雎｡縺九ｉ髯､螟悶☆繧九ｈ縺�縺ｫ�ｼ�",
        tags = {"!!STEP2", "繝輔ぃ繧､繝ｫ蜈･蜃ｺ蜉�"}
    )
    @PostMapping(value = "/api/userSkill/export", consumes = MediaType.APPLICATION_JSON_VALUE)
    ResponseEntity<ExportResponse> exportUserSkillData(
		@RequestBody ExportDataParamDomain param
	) throws Exception {
        return ResponseEntity.ok(new ExportResponse(
            skillEditIOService.exportDataExcel(param)
        ));
    }

    //////////蛟倶ｺｺ繧ｹ繧ｭ繝ｫ蜈･蜉帙ョ繝ｼ繧ｿ 繧､繝ｳ繝昴�ｼ繝�//////////
    @Data
    @AllArgsConstructor
    class importDataResponse{
        List<ImportSkillEditDataDomain> importData;
    }
    @ApiOperation(
        value = "蛟倶ｺｺ繧ｹ繧ｭ繝ｫ蜈･蜉帙ョ繝ｼ繧ｿ_繧､繝ｳ繝昴�ｼ繝�", 
        notes = "Excel繝輔ぃ繧､繝ｫ縺ｮ蜀�螳ｹ繧剃ｸｭ螟ｮ繧ｰ繝ｪ繝�繝峨�ｮ繝√ぉ繝�繧ｯ迥ｶ豕√↓蜿肴丐縺励∪縺吶��(繝�繝ｼ繧ｿ繝吶�ｼ繧ｹ縺ｫ縺ｯ蜿肴丐縺励∪縺帙ｓ縲�)<br>" +
                "縲心TEP2縲代う繝ｳ繝昴�ｼ繝亥ｯｾ雎｡縺ｫ繝医Ξ繝ｼ繝九Φ繧ｰ蛻励′霑ｽ蜉�縺輔ｌ縲√せ繧ｭ繝ｫ繧ｳ繝ｼ繝牙�励′遘ｻ蜍輔＠縺ｾ縺吶��",
        tags = {"!!STEP2", "繝輔ぃ繧､繝ｫ蜈･蜃ｺ蜉�"}
    )
    @PostMapping("/api/userSkill/import")
    ResponseEntity<importDataResponse> importUserSkillData(
		@ApiParam(value = "xlsx繝輔ぃ繧､繝ｫ(string縺ｧ縺ｯ縺ｪ縺�)", required = true) @RequestParam("FileData") MultipartFile FileData,
        @RequestParam("lang") String lang,
        @RequestParam("targetUserId") String targetUserId
    ) throws Exception 
    {
        return ResponseEntity.ok(new importDataResponse(
            skillEditIOService.importDataExcel(FileData, lang, targetUserId)
        ));
    }


    
/************************************* 蜈･蜉帛��螳ｹ蜿肴丐  *************************************/

    /*
     * 蛟倶ｺｺ繧ｹ繧ｭ繝ｫ蜈･蜉帙ョ繝ｼ繧ｿ 蜿肴丐
     * 逕ｳ隲九�ｻ隧穂ｾ｡閠�螟画峩繝ｻ霑泌唆繝ｻ謇ｿ隱阪ｂ縺薙�ｮAPI縺ｧ
     */
    @ApiOperation(
        value = "蛟倶ｺｺ繧ｹ繧ｭ繝ｫ蜈･蜉帙ョ繝ｼ繧ｿ縺ｮ蜿肴丐", 
        notes = "荳ｭ螟ｮ繧ｰ繝ｪ繝�繝峨〒縺ｮ邱ｨ髮�迥ｶ豕√ｒ蜿肴丐縺励∪縺吶��<br>" +
                "蜃ｦ逅�蜀�螳ｹ縺ｯreqType(菫晏ｭ�(0)繝ｻ逕ｳ隲�(1)繝ｻ謇ｿ隱�(2)繝ｻ霑泌唆(3)繝ｻ隧穂ｾ｡閠�螟画峩(4))縺ｫ蠢懊§縺ｦ蛻�蟯舌＠縺ｾ縺吶��<br>" +
                "縲心TEP2縲� 譖ｴ譁ｰ蟇ｾ雎｡縺ｨ縺励※繝医Ξ繝ｼ繝九Φ繧ｰ縺瑚ｿｽ蜉�縺輔ｌ縺ｾ縺吶��",
        tags = {"!!STEP2", "繝�繝ｼ繧ｿ繝吶�ｼ繧ｹ譖ｴ譁ｰ"}
    )
    @PostMapping("/api/userSkill/setData")
    void saveUserSkillData(
        @RequestBody EditedDataDomain editedData
    ) throws Exception 
    {
        skillEditService.setData(editedData);
    }
}
