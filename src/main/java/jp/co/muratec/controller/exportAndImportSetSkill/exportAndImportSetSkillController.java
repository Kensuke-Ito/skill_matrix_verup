package jp.co.muratec.controller.exportAndImportSetSkill;

import java.sql.SQLException;
import java.sql.SQLSyntaxErrorException;import java.util.List;

import org.apache.ibatis.exceptions.PersistenceException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.BadSqlGrammarException;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import jp.co.muratec.common.ApiStatus;
import jp.co.muratec.common.ErrorCode;
import jp.co.muratec.common.Tip;
import jp.co.muratec.common.domain.ApiListResponseDomain;
import jp.co.muratec.common.domain.ApiResponse;
import jp.co.muratec.common.domain.ApiResponseDomain;
import jp.co.muratec.domain.exportAndImportSetSkill.ModelsForm;
import jp.co.muratec.domain.exportAndImportSetSkill.ResponseImport;
import jp.co.muratec.domain.exportAndImportSetSkill.dataExport;
import jp.co.muratec.domain.exportAndImportSetSkill.dataImport;
import jp.co.muratec.domain.exportAndImportSetSkill.exportAndImportSetSkillDataSearch;
import jp.co.muratec.domain.exportAndImportSetSkill.listConditionExportData;
import jp.co.muratec.service.exportAndImportSetSkill.exportAndImportSetSkillDataSearchService;

@RestController
public class exportAndImportSetSkillController {
	Logger log = LoggerFactory.getLogger(this.getClass());
	
	@Autowired
	private exportAndImportSetSkillDataSearchService service;
	
	@RequestMapping(value = "/api/batchOuput/search", method = RequestMethod.GET)
	private ResponseEntity<ApiResponseDomain<exportAndImportSetSkillDataSearch>> getDataSetSkill(
			@RequestParam(name = "lang",required = true) String lang,
			@RequestParam(name = "departmentCode",required = true) String departmentCode,
			@RequestParam(name = "officeId",required = true) String officeId,
			@RequestParam(name = "busyoNo",required = true) Long busyoNo,
			@RequestParam(name = "lcCode",required = false) Long lcCode
			) {
		ApiResponseDomain<exportAndImportSetSkillDataSearch> res = new ApiResponseDomain<exportAndImportSetSkillDataSearch>();
		try {
			res.setResult(service.getData(lang, departmentCode,officeId, busyoNo,lcCode));
			res.setStatusCode(ApiStatus.Successed.toString());
		} catch (Exception e) {
			log.error("", e);
			if (e instanceof SQLException || e instanceof SQLSyntaxErrorException || e instanceof BadSqlGrammarException
					|| e instanceof PersistenceException) {
				res.setTip(Tip.DBException.toString());
				res.setErrorCode(ErrorCode.DBException.toString());
				return new ResponseEntity<>(res, HttpStatus.BAD_REQUEST);
			} else {
				res.setTip(Tip.Exception.toString());
				res.setErrorCode(ErrorCode.Exception.toString());
				return new ResponseEntity<>(res, HttpStatus.INTERNAL_SERVER_ERROR);
			}
		} finally {
			log.debug("Response:" + res.toString());
			log.debug("Finished Api Get repair");
		}
		return ResponseEntity.ok(res);
	}
	
	@RequestMapping(value = "/api/getDataForSetExportSkill", method = RequestMethod.POST)
	private ResponseEntity<ApiListResponseDomain<dataExport>> getDataExportSetSkill(
			@RequestBody List<listConditionExportData> condition,
			@RequestParam(name = "lang",required = true) String lang,
			@RequestParam(name = "year",required = true) Integer year
			) {
		ApiListResponseDomain<dataExport> res = new ApiListResponseDomain<dataExport>();
		try {
			res.setResult(service.getDataExportSetSkill(condition, lang, year));
			res.setStatusCode(ApiStatus.Successed.toString());
		} catch (Exception e) {
			log.error("", e);
			if (e instanceof SQLException || e instanceof SQLSyntaxErrorException || e instanceof BadSqlGrammarException
					|| e instanceof PersistenceException) {
				res.setTip(Tip.DBException.toString());
				res.setErrorCode(ErrorCode.DBException.toString());
				return new ResponseEntity<>(res, HttpStatus.BAD_REQUEST);
			} else {
				res.setTip(Tip.Exception.toString());
				res.setErrorCode(ErrorCode.Exception.toString());
				return new ResponseEntity<>(res, HttpStatus.INTERNAL_SERVER_ERROR);
			}
		} finally {
			log.debug("Response:" + res.toString());
			log.debug("Finished Api Get repair");
		}
		return ResponseEntity.ok(res);
	}
	
	@RequestMapping(value = "/api/importDataSetSkill", method = RequestMethod.POST)
	private ResponseEntity<ApiResponseDomain<ResponseImport>> importDataSetSkill(
			@RequestBody List<dataImport> data,
			@RequestParam(name = "lang",required = true) String lang,
			@RequestParam(name = "year",required = true) Integer year
			) {
		ApiResponseDomain<ResponseImport> res = new ApiResponseDomain<ResponseImport>();
		try {
			res.setResult(service.importDataSetSkill(data, lang, year));
			res.setStatusCode(ApiStatus.Successed.toString());
		} catch (Exception e) {
			log.error("", e);
			if (e instanceof SQLException || e instanceof SQLSyntaxErrorException || e instanceof BadSqlGrammarException
					|| e instanceof PersistenceException) {
				res.setTip(Tip.DBException.toString());
				res.setErrorCode(ErrorCode.DBException.toString());
				return new ResponseEntity<>(res, HttpStatus.BAD_REQUEST);
			} else {
				res.setTip(Tip.Exception.toString());
				res.setErrorCode(ErrorCode.Exception.toString());
				return new ResponseEntity<>(res, HttpStatus.INTERNAL_SERVER_ERROR);
			}
		} finally {
			log.debug("Response:" + res.toString());
			log.debug("Finished Api Get repair");
		}
		return ResponseEntity.ok(res);
	}

	@RequestMapping(value = "/api/approve-user-model", method = RequestMethod.POST)
	private ResponseEntity<ApiResponse> approveModelsForm(
			@RequestBody ModelsForm modelsForm
			) {
		ApiResponse res = new ApiResponse();
		try {
			service.approveModelsForm(modelsForm);
			res.setStatusCode(ApiStatus.Successed.toString());
		} catch (Exception e) {
			log.error("", e);
			if (e instanceof SQLException || e instanceof SQLSyntaxErrorException || e instanceof BadSqlGrammarException
					|| e instanceof PersistenceException) {
				res.setTip(Tip.DBException.toString());
				res.setErrorCode(ErrorCode.DBException.toString());
				return new ResponseEntity<>(res, HttpStatus.BAD_REQUEST);
			} else {
				res.setTip(Tip.Exception.toString());
				res.setErrorCode(ErrorCode.Exception.toString());
				return new ResponseEntity<>(res, HttpStatus.INTERNAL_SERVER_ERROR);
			}
		} finally {
			log.debug("Response:" + res.toString());
			log.debug("Finished Api Get repair");
		}
		return ResponseEntity.ok(res);
	}
}
