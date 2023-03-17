package jp.co.muratec.controller.importExcel;

import org.slf4j.LoggerFactory;

import java.sql.SQLException;
import java.sql.SQLSyntaxErrorException;
import java.util.List;

import org.apache.ibatis.exceptions.PersistenceException;
import org.slf4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.BadSqlGrammarException;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import jp.co.muratec.common.ApiStatus;
import jp.co.muratec.common.ErrorCode;
import jp.co.muratec.common.Tip;
import jp.co.muratec.common.domain.ApiListResponseDomain;
import jp.co.muratec.common.domain.ApiResponseDomain;
import jp.co.muratec.domain.importExcel.BusyoMasterDataDomain;
import jp.co.muratec.domain.importExcel.ColumnMasterDataDomain;
import jp.co.muratec.domain.importExcel.EmpMasterDataDomain;
import jp.co.muratec.domain.importExcel.ErrorDataDomain;
import jp.co.muratec.domain.importExcel.EvalMasterDataImport;
import jp.co.muratec.domain.importExcel.LvMasterDataImport;
import jp.co.muratec.domain.importExcel.PartnerMasterDataDomain;
import jp.co.muratec.domain.importExcel.ResponseDomain;
import jp.co.muratec.domain.importExcel.ResultImport;
import jp.co.muratec.domain.importExcel.SkillImportData;
import jp.co.muratec.domain.importExcel.UploadReq;
import jp.co.muratec.domain.manage.Level.APIParam.UpdateLevelParamDomain;
import jp.co.muratec.service.importExcel.CheckVersion;
import jp.co.muratec.service.importExcel.ImportDataService;

@RestController
public class ImportDataController {
	
	Logger log = LoggerFactory.getLogger(this.getClass());
	
	
	@Autowired
	ImportDataService importDataService;
	
	@Autowired
	CheckVersion checkVerison;
//	@Autowired
//	ImportDataService excelService;
	
//	@Autowired
//	LogService logService;
//	
//	@Autowired
//	UtilService util;
	
	//API import excel skill Master
	@RequestMapping(value="/api/importExcelSkillMaster",method=RequestMethod.POST)
	public ResponseEntity<ApiResponseDomain<ResponseDomain>> importExcelSkillMaster(
			@RequestBody List<SkillImportData> skillMasterDataImport
			)
			 {	
		ApiResponseDomain<ResponseDomain> response = new ApiResponseDomain<ResponseDomain>();
		if(skillMasterDataImport == null || skillMasterDataImport.size() == 0) {
			return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
		}
		log.debug("Started Api Import Excel");
		try {				
				response = importDataService.processSkillDataExcel(skillMasterDataImport);

		} catch (Exception e) {
			//importData縺ｮ繝｡繝｢繝ｪ繧貞炎髯､縺吶ｋ縲�
		//	SaveImportData.clear(userId.toString());
			log.error("", e);
			if (e instanceof SQLException || e instanceof SQLSyntaxErrorException || e instanceof BadSqlGrammarException
					|| e instanceof PersistenceException) {
				response.setTip(Tip.DBException.toString());
				response.setErrorCode(ErrorCode.DBException.toString());
				return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
			} else {
				response.setTip(Tip.Exception.toString());
				response.setErrorCode(ErrorCode.Exception.toString());
				return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
			}
		} finally {
			log.debug("Response:" + response.toString());
			log.debug("Finished Api Import Excel");
		}
		return ResponseEntity.ok(response);
	}
	
	//Api import excel Level Master
	@RequestMapping(value="/api/importExcelLvMaster",method=RequestMethod.POST)
	public ResponseEntity<ApiResponseDomain<ResponseDomain>> importExcelLvMaster(
			@RequestBody List<LvMasterDataImport> lvMasterDataImport
			)
			 {	
		ApiResponseDomain<ResponseDomain> response = new ApiResponseDomain<ResponseDomain>();
		if(lvMasterDataImport == null || lvMasterDataImport.size() == 0) {
			return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
		}
		log.debug("Started Api Import Excel");
		try {				
				response = importDataService.processLevelDataExcel(lvMasterDataImport);

		} catch (Exception e) {
			//importData縺ｮ繝｡繝｢繝ｪ繧貞炎髯､縺吶ｋ縲�
		//	SaveImportData.clear(userId.toString());
			log.error("", e);
			if (e instanceof SQLException || e instanceof SQLSyntaxErrorException || e instanceof BadSqlGrammarException
					|| e instanceof PersistenceException) {
				response.setTip(Tip.DBException.toString());
				response.setErrorCode(ErrorCode.DBException.toString());
				return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
			} else {
				response.setTip(Tip.Exception.toString());
				response.setErrorCode(ErrorCode.Exception.toString());
				return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
			}
		} finally {
			log.debug("Response:" + response.toString());
			log.debug("Finished Api Import Excel");
		}
		return ResponseEntity.ok(response);
	}
	
	// API Import Excel Eval Master
	@RequestMapping(value="/api/importExcelEvalMaster",method=RequestMethod.POST)
	public ResponseEntity<ApiResponseDomain<ResponseDomain>> importExcelEvalMaster(
			@RequestBody List<EvalMasterDataImport> evalMasterDataImport
			)
			 {	
		ApiResponseDomain<ResponseDomain> response = new ApiResponseDomain<ResponseDomain>();
		if(evalMasterDataImport == null || evalMasterDataImport.size() == 0) {
			return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
		}
		log.debug("Started Api Import Excel");
		try {				
				response = importDataService.processEvalDataExcel(evalMasterDataImport);

		} catch (Exception e) {
			//importData縺ｮ繝｡繝｢繝ｪ繧貞炎髯､縺吶ｋ縲�
		//	SaveImportData.clear(userId.toString());
			log.error("", e);
			if (e instanceof SQLException || e instanceof SQLSyntaxErrorException || e instanceof BadSqlGrammarException
					|| e instanceof PersistenceException) {
				response.setTip(Tip.DBException.toString());
				response.setErrorCode(ErrorCode.DBException.toString());
				return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
			} else {
				response.setTip(Tip.Exception.toString());
				response.setErrorCode(ErrorCode.Exception.toString());
				return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
			}
		} finally {
			log.debug("Response:" + response.toString());
			log.debug("Finished Api Import Excel");
		}
		return ResponseEntity.ok(response);
	}
	
	// API Import Excel Emp Master
	@RequestMapping(value="/api/importExcelEmpMaster",method=RequestMethod.POST)
	public ResponseEntity<ApiResponseDomain<ResponseDomain>> importExcelEmpMaster(
			@RequestBody List<EmpMasterDataDomain> empMasterDataImport
			)
			 {	
		ApiResponseDomain<ResponseDomain> response = new ApiResponseDomain<ResponseDomain>();
		if(empMasterDataImport == null || empMasterDataImport.size() == 0) {
			return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
		}
		log.debug("Started Api Import Excel");
		try {				
				response = importDataService.processEmpDataExcel(empMasterDataImport);

		} catch (Exception e) {
			//importData縺ｮ繝｡繝｢繝ｪ繧貞炎髯､縺吶ｋ縲�
		//	SaveImportData.clear(userId.toString());
			log.error("", e);
			if (e instanceof SQLException || e instanceof SQLSyntaxErrorException || e instanceof BadSqlGrammarException
					|| e instanceof PersistenceException) {
				response.setTip(Tip.DBException.toString());
				response.setErrorCode(ErrorCode.DBException.toString());
				return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
			} else {
				response.setTip(Tip.Exception.toString());
				response.setErrorCode(ErrorCode.Exception.toString());
				return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
			}
		} finally {
			log.debug("Response:" + response.toString());
			log.debug("Finished Api Import Excel");
		}
		return ResponseEntity.ok(response);
	}
	
	// API Import Excel Partner Master
	@RequestMapping(value="/api/importExcelPartnerMaster",method=RequestMethod.POST)
	public ResponseEntity<ApiResponseDomain<ResponseDomain>> importExcelPartnerMaster(
			@RequestBody List<PartnerMasterDataDomain> partnerMasterDataImport
			)
			 {	
		ApiResponseDomain<ResponseDomain> response = new ApiResponseDomain<ResponseDomain>();
		if(partnerMasterDataImport == null || partnerMasterDataImport.size() == 0) {
			return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
		}
		log.debug("Started Api Import Excel");
		try {				
				response = importDataService.processPartnerDataExcel(partnerMasterDataImport);

		} catch (Exception e) {
			//importData縺ｮ繝｡繝｢繝ｪ繧貞炎髯､縺吶ｋ縲�
		//	SaveImportData.clear(userId.toString());
			log.error("", e);
			if (e instanceof SQLException || e instanceof SQLSyntaxErrorException || e instanceof BadSqlGrammarException
					|| e instanceof PersistenceException) {
				response.setTip(Tip.DBException.toString());
				response.setErrorCode(ErrorCode.DBException.toString());
				return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
			} else {
				response.setTip(Tip.Exception.toString());
				response.setErrorCode(ErrorCode.Exception.toString());
				return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
			}
		} finally {
			log.debug("Response:" + response.toString());
			log.debug("Finished Api Import Excel");
		}
		return ResponseEntity.ok(response);
	}
	
	// API Import Excel Busyo Master
	@RequestMapping(value="/api/importExcelBusyoMaster",method=RequestMethod.POST)
	public ResponseEntity<ApiResponseDomain<ResponseDomain>> importExcelBusyoMaster(
			@RequestBody List<BusyoMasterDataDomain> busyoMasterDataImport
			)
			 {	
		ApiResponseDomain<ResponseDomain> response = new ApiResponseDomain<ResponseDomain>();
		if(busyoMasterDataImport == null || busyoMasterDataImport.size() == 0) {
			return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
		}
		log.debug("Started Api Import Excel");
		try {				
				response = importDataService.processBusyoDataExcel(busyoMasterDataImport);

		} catch (Exception e) {
			//importData縺ｮ繝｡繝｢繝ｪ繧貞炎髯､縺吶ｋ縲�
		//	SaveImportData.clear(userId.toString());
			log.error("", e);
			if (e instanceof SQLException || e instanceof SQLSyntaxErrorException || e instanceof BadSqlGrammarException
					|| e instanceof PersistenceException) {
				response.setTip(Tip.DBException.toString());
				response.setErrorCode(ErrorCode.DBException.toString());
				return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
			} else {
				response.setTip(Tip.Exception.toString());
				response.setErrorCode(ErrorCode.Exception.toString());
				return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
			}
		} finally {
			log.debug("Response:" + response.toString());
			log.debug("Finished Api Import Excel");
		}
		return ResponseEntity.ok(response);
	}
	
	// API Import Excel Column Master
		@RequestMapping(value="/api/importExcelColumnMaster",method=RequestMethod.POST)
		public ResponseEntity<ApiResponseDomain<ResponseDomain>> importExcelColumnMaster(
				@RequestBody List<ColumnMasterDataDomain> columnMasterDataImport
				)
				 {	
			ApiResponseDomain<ResponseDomain> response = new ApiResponseDomain<ResponseDomain>();
			if(columnMasterDataImport == null || columnMasterDataImport.size() == 0) {
				return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
			}
			log.debug("Started Api Import Excel");
			try {				
					response = importDataService.processColumnDataExcel(columnMasterDataImport);

			} catch (Exception e) {
				//importData縺ｮ繝｡繝｢繝ｪ繧貞炎髯､縺吶ｋ縲�
			//	SaveImportData.clear(userId.toString());
				log.error("", e);
				if (e instanceof SQLException || e instanceof SQLSyntaxErrorException || e instanceof BadSqlGrammarException
						|| e instanceof PersistenceException) {
					response.setTip(Tip.DBException.toString());
					response.setErrorCode(ErrorCode.DBException.toString());
					return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
				} else {
					response.setTip(Tip.Exception.toString());
					response.setErrorCode(ErrorCode.Exception.toString());
					return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
				}
			} finally {
				log.debug("Response:" + response.toString());
				log.debug("Finished Api Import Excel");
			}
			return ResponseEntity.ok(response);
		}
}
