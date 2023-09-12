package jp.co.muratec.controller.lang;
import org.apache.poi.util.StringUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import jp.co.muratec.common.domain.ApiResponseDomain;
import jp.co.muratec.service.lang.crypt.CryptService;


@RestController
public class LangController {
	@Autowired
	CryptService service;
	
	@RequestMapping(value="/get-lang", method=RequestMethod.GET)
	public ResponseEntity<ApiResponseDomain<String>> getlang(
			@CookieValue("secllang") String secllang
		) throws Exception
 	{
		ApiResponseDomain<String> res = new ApiResponseDomain<String>();
		res.setResult(service.decrypt(secllang));
		return ResponseEntity.ok(res);
	}
}
