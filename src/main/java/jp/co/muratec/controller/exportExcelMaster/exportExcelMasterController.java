package jp.co.muratec.controller.exportExcelMaster;

import java.io.IOException;
import java.sql.SQLException;
import java.sql.SQLSyntaxErrorException;
import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.apache.ibatis.exceptions.PersistenceException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.BadSqlGrammarException;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import jp.co.muratec.common.ErrorCode;
import jp.co.muratec.common.Tip;
import jp.co.muratec.common.domain.ApiResponseDomain;
import jp.co.muratec.controller.manage.SkillController;
import jp.co.muratec.domain.exportExcelMaster.ColumnDataExport;
import jp.co.muratec.domain.exportExcelMaster.EmpDataExport;
import jp.co.muratec.domain.exportExcelMaster.EvalDataExport;
import jp.co.muratec.domain.exportExcelMaster.LevelDataExport;
import jp.co.muratec.domain.exportExcelMaster.MstLocationSearchCondition;
import jp.co.muratec.domain.exportExcelMaster.MstPartnerSearchCondition;
import jp.co.muratec.domain.exportExcelMaster.SkillRegisterDataExport;
import jp.co.muratec.domain.exportExcelMaster.SkillSearchCondition;
import jp.co.muratec.domain.importExcel.ResponseDomain;
import jp.co.muratec.domain.importExcel.UploadReq;
import jp.co.muratec.domain.manage.Skill.APIResult.SkillListDomain;
import jp.co.muratec.service.exportExcelMaster.BaseExcelOutput;
import jp.co.muratec.service.exportExcelMaster.ExportExcelMasterService;
import jp.co.muratec.service.importExcel.ImportDataService;
import lombok.AllArgsConstructor;
import lombok.Data;

@RestController
public class exportExcelMasterController extends BaseExcelOutput {

	Logger log = LoggerFactory.getLogger(this.getClass());

	@Data
	@AllArgsConstructor
	class SkillListExportResponse{
			List<SkillRegisterDataExport> dataList;
	}
	
	@Autowired
	private ExportExcelMasterService exportExcelMasterService;

	//skill export
	@RequestMapping(value="/api/getDataForExportSkill",method=RequestMethod.POST)
	public ResponseEntity<SkillListExportResponse> exportDataSkill(
			@RequestBody(required = true) List<Integer> skillCodeList,
			@RequestParam(required = true) String lang
			) throws Exception {		
			return ResponseEntity.ok(
				new SkillListExportResponse(
						exportExcelMasterService.getDataForExportSkill(
						skillCodeList,
						lang
					)
				)
			);
	}
	
//	//level export
//	@RequestMapping(value="/api/exportDataLevel",method=RequestMethod.POST)
//	public ResponseEntity<ResExcel> exportDataLevel(
//			@RequestBody(required = true) LevelDataExport dataSearch,
//			@RequestParam(name = "lang") String lang,
//			HttpServletResponse response) throws IOException {
//		
//		log.debug("Started Api export assignment");
//		
//		ResErrorExcel resObj = null;
//		try {
//			resObj = exportExcelMasterService.exportDataLevel(dataSearch,lang);
//		} catch (Exception ex) {
//			log.error("", ex);
//			response.setStatus(HttpStatus.INTERNAL_SERVER_ERROR.value());
//		} finally {
//			log.debug("Finish Api Export Excel");
//		}
//		if (resObj.getErrors().isEmpty()) {
//			return ResponseEntity.ok((ResExcel) resObj);
//		}
//		else {
//			return ResponseEntity.badRequest().body(resObj);
//		}
//	}
//	
//	//Eval export
//	@RequestMapping(value="/api/exportDataEval",method=RequestMethod.POST)
//	public ResponseEntity<ResExcel> exportDataEval(
//			@RequestBody(required = true) EvalDataExport dataSearch,
//			@RequestParam(name = "lang") String lang,
//			HttpServletResponse response) throws IOException {
//		
//		log.debug("Started Api export assignment");
//		
//		ResErrorExcel resObj = null;
//		try {
//			resObj = exportExcelMasterService.exportDataEval(dataSearch,lang);
//		} catch (Exception ex) {
//			log.error("", ex);
//			response.setStatus(HttpStatus.INTERNAL_SERVER_ERROR.value());
//		} finally {
//			log.debug("Finish Api Export Excel");
//		}
//		if (resObj.getErrors().isEmpty()) {
//			return ResponseEntity.ok((ResExcel) resObj);
//		}
//		else {
//			return ResponseEntity.badRequest().body(resObj);
//		}
//	}
//	
//	
//	//Emp export
//	@RequestMapping(value="/api/exportDataEmp",method=RequestMethod.POST)
//	public ResponseEntity<ResExcel> exportDataEmp(
//			@RequestBody(required = true) EmpDataExport dataSearch,
//			@RequestParam(name = "lang") String lang,
//			HttpServletResponse response) throws IOException {
//		
//		log.debug("Started Api export assignment");
//		
//		ResErrorExcel resObj = null;
//		try {
//			resObj = exportExcelMasterService.exportDataEmp(dataSearch,lang);
//		} catch (Exception ex) {
//			log.error("", ex);
//			response.setStatus(HttpStatus.INTERNAL_SERVER_ERROR.value());
//		} finally {
//			log.debug("Finish Api Export Excel");
//		}
//		if (resObj.getErrors().isEmpty()) {
//			return ResponseEntity.ok((ResExcel) resObj);
//		}
//		else {
//			return ResponseEntity.badRequest().body(resObj);
//		}
//	}
//	
//	//Partner Export
//	@RequestMapping(value="/api/exportDataPartner",method=RequestMethod.POST)
//	public ResponseEntity<ResExcel> exportDataPartner(
//			@RequestBody(required = true) MstPartnerSearchCondition dataSearch,
//			@RequestParam(name = "lang") String lang,
//			HttpServletResponse response) throws IOException {
//		
//		log.debug("Started Api export assignment");
//		
//		ResErrorExcel resObj = null;
//		try {
//			resObj = exportExcelMasterService.exportDataPartner(dataSearch, lang);
//		} catch (Exception ex) {
//			log.error("", ex);
//			response.setStatus(HttpStatus.INTERNAL_SERVER_ERROR.value());
//		} finally {
//			log.debug("Finish Api Export Excel");
//		}
//		if (resObj.getErrors().isEmpty()) {
//			return ResponseEntity.ok((ResExcel) resObj);
//		}
//		else {
//			return ResponseEntity.badRequest().body(resObj);
//		}
//	}	
//	
//	//Location export
//	@RequestMapping(value="/api/exportDataLoc",method=RequestMethod.POST)
//	public ResponseEntity<ResExcel> exportDataLoc(
//			@RequestBody(required = true) MstLocationSearchCondition dataSearch,
//			@RequestParam(name = "lang") String lang,
//			HttpServletResponse response) throws IOException {
//		
//		log.debug("Started Api export assignment");
//		
//		ResErrorExcel resObj = null;
//		try {
//			resObj = exportExcelMasterService.exportDataLoc(dataSearch, lang);
//		} catch (Exception ex) {
//			log.error("", ex);
//			response.setStatus(HttpStatus.INTERNAL_SERVER_ERROR.value());
//		} finally {
//			log.debug("Finish Api Export Excel");
//		}
//		if (resObj.getErrors().isEmpty()) {
//			return ResponseEntity.ok((ResExcel) resObj);
//		}
//		else {
//			return ResponseEntity.badRequest().body(resObj);
//		}
//	}	
//	
//	//Column export
//	@RequestMapping(value="/api/exportDataColumn",method=RequestMethod.POST)
//	public ResponseEntity<ResExcel> exportDataColumn(
//			@RequestParam(name ="column") String column,
//			@RequestParam(name = "lang") String lang,
//			HttpServletResponse response) throws IOException {
//		
//		log.debug("Started Api export assignment");
//		
//		ResErrorExcel resObj = null;
//		try {
//			resObj = exportExcelMasterService.exportDataColumn(column ,lang);
//		} catch (Exception ex) {
//			log.error("", ex);
//			response.setStatus(HttpStatus.INTERNAL_SERVER_ERROR.value());
//		} finally {
//			log.debug("Finish Api Export Excel");
//		}
//		if (resObj.getErrors().isEmpty()) {
//			return ResponseEntity.ok((ResExcel) resObj);
//		}
//		else {
//			return ResponseEntity.badRequest().body(resObj);
//		}
//	}	
		
}
