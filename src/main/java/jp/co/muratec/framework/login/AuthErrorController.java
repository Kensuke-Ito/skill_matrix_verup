package jp.co.muratec.framework.login;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping(value = "/autherror")
public class AuthErrorController {
	@Value("${login-url}")
	String LOGIN_URL;

	@Value("${login-type}")
	Integer LOGIN_TYPE;

	@RequestMapping
	String index() {
		if(LOGIN_TYPE == 0){
			return "/login/index.html";
		}
		return "redirect:" + LOGIN_URL;
	}
	
}
