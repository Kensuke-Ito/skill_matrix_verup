package jp.co.muratec.controller.dialogs;

import java.sql.SQLException;
import java.sql.SQLSyntaxErrorException;

import org.apache.ibatis.exceptions.PersistenceException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.BadSqlGrammarException;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;


import jp.co.muratec.domain.skillSetting.ApiResponseDomain;
import jp.co.muratec.service.dialogs.LcDialogService;
import jp.co.muratec.domain.dialogs.lc.LcDomain;


@RestController
public class LcDialogController {

	@Autowired
	LcDialogService service;
	
	@RequestMapping(value = "/api/lcDialog/getLCs", method = RequestMethod.GET)
	ResponseEntity<ApiResponseDomain<LcDomain>> getLCs(
		@RequestParam(name="lcCon",required=false) String lcCon
	) throws Exception{
		ApiResponseDomain<LcDomain> res = new ApiResponseDomain<LcDomain>();
		try {
			res.setDataList(service.getLCs(lcCon));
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
