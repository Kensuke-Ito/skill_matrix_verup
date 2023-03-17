package jp.co.muratec.controller.skillSetting;

import java.sql.SQLException;
import java.sql.SQLSyntaxErrorException;
import java.util.List;

import org.apache.ibatis.exceptions.PersistenceException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.BadSqlGrammarException;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import jp.co.muratec.domain.skillSetting.ApiResponseDomain;
import jp.co.muratec.domain.skillSetting.SkillSettingOptions;
import jp.co.muratec.domain.skillSetting.SkillSettingSearchDomain;
import jp.co.muratec.service.skillSetting.SkillSettingService;
import jp.co.muratec.domain.skillSetting.SkillSettingDomain;

@RestController
public class SkillSettingController {
	@Autowired
	private SkillSettingService service;
	
	@RequestMapping(value = "/api/skillSetting/getOptions", method = RequestMethod.GET)
	ResponseEntity<ApiResponseDomain<SkillSettingOptions>> getOptions(
		@RequestParam("lang") String lang
	) throws Exception{
		ApiResponseDomain<SkillSettingOptions> res = new ApiResponseDomain<SkillSettingOptions>();
		try {
			res.setData(service.getOptions(lang));
		} catch (Exception e) {
			if (e instanceof SQLException || e instanceof SQLSyntaxErrorException || e instanceof BadSqlGrammarException
					|| e instanceof PersistenceException || e.getMessage().toString().contains("ORA-")) {
				res.setErrorCode("E98");
				return new ResponseEntity<>(res, HttpStatus.BAD_REQUEST);
			} else {
				res.setErrorCode("E99");
				return new ResponseEntity<>(res, HttpStatus.INTERNAL_SERVER_ERROR);
			}
		}
		
		return ResponseEntity.ok(res);
	}
	
	@RequestMapping(value = "/api/skillSetting/SkillSettings", method = RequestMethod.POST)
	ResponseEntity<ApiResponseDomain<SkillSettingDomain>> getSkillSettings(
		@RequestBody() SkillSettingSearchDomain data, @RequestParam("lang") String lang
	) throws Exception{
		
		ApiResponseDomain<SkillSettingDomain> res = new ApiResponseDomain<SkillSettingDomain>();
		try {
			res.setDataList(service.getSkillSettings(data,lang));
		} catch (Exception e) {
			if (e instanceof SQLException || e instanceof SQLSyntaxErrorException || e instanceof BadSqlGrammarException
					|| e instanceof PersistenceException || e.getMessage().toString().contains("ORA-")) {
				res.setErrorCode("E98");
				return new ResponseEntity<>(res, HttpStatus.BAD_REQUEST);
			} else {
				res.setErrorCode("E99");
				return new ResponseEntity<>(res, HttpStatus.INTERNAL_SERVER_ERROR);
			}
		}
		
		return ResponseEntity.ok(res);
	}
	
	@RequestMapping(value = "/api/skillSetting/SkillSettings", method = RequestMethod.PUT)
	ResponseEntity<ApiResponseDomain> updateSkillSettings(
		@RequestBody() List<SkillSettingDomain> data
	) throws Exception{
		ApiResponseDomain res = new ApiResponseDomain();
		try {
			if(data == null || data.size() == 0) {
				res.setErrorCode("E98");
				return new ResponseEntity<>(res, HttpStatus.BAD_REQUEST);
			}
			service.updateSkillSettings(data);
		} catch (Exception e) {
			if (e instanceof SQLException || e instanceof SQLSyntaxErrorException || e instanceof BadSqlGrammarException
					|| e instanceof PersistenceException || e.getMessage().toString().contains("ORA-")) {
				res.setErrorCode("E98");
				return new ResponseEntity<>(res, HttpStatus.BAD_REQUEST);
			} else {
				res.setErrorCode("E99");
				return new ResponseEntity<>(res, HttpStatus.INTERNAL_SERVER_ERROR);
			}
		}
		
		return ResponseEntity.ok(res);
	}
	
	
	@RequestMapping(value = "/api/skillSetting/getNextYear", method = RequestMethod.GET)
	ResponseEntity<ApiResponseDomain<Long>> getNextYear(
		@RequestParam("busyoNo") Long busyoNo
	) throws Exception{
		ApiResponseDomain<Long> res = new ApiResponseDomain<Long>();
		try {
			res.setData(service.getNextYear(busyoNo));
		} catch (Exception e) {
			if (e instanceof SQLException || e instanceof SQLSyntaxErrorException || e instanceof BadSqlGrammarException
					|| e instanceof PersistenceException || e.getMessage().toString().contains("ORA-")) {
				res.setErrorCode("E98");
				return new ResponseEntity<>(res, HttpStatus.BAD_REQUEST);
			} else {
				res.setErrorCode("E99");
				return new ResponseEntity<>(res, HttpStatus.INTERNAL_SERVER_ERROR);
			}
		}
		
		return ResponseEntity.ok(res);
	}
	
	@RequestMapping(value = "/api/skillSetting/registNextYearSkill", method = RequestMethod.PUT)
	ResponseEntity<ApiResponseDomain> registNextYearSkill(
			@RequestParam("busyoNo") Long busyoNo,
			@RequestParam("year") Long year
	) throws Exception{
		ApiResponseDomain res = new ApiResponseDomain();
		try {
			service.nextYearSchedule(busyoNo, year);
		} catch (Exception e) {
			if (e instanceof SQLException || e instanceof SQLSyntaxErrorException || e instanceof BadSqlGrammarException
					|| e instanceof PersistenceException || e.getMessage().toString().contains("ORA-")) {
				res.setErrorCode("E98");
				return new ResponseEntity<>(res, HttpStatus.BAD_REQUEST);
			} else {
				res.setErrorCode("E99");
				return new ResponseEntity<>(res, HttpStatus.INTERNAL_SERVER_ERROR);
			}
		}
		
		return ResponseEntity.ok(res);
	}

}
