package jp.co.muratec.framework.login;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.apache.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationContext;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


@RestController
public class LoginController {
	
	Logger log = Logger.getLogger(this.getClass());
	
	private LoginService service;
	@Autowired
	private ApplicationContext context;
	
	@RequestMapping(value = "/login/auth")
	public ResponseEntity<AbstLoginResponse> login(HttpServletRequest request, HttpServletResponse response) {
		AbstLoginResponse res;
		try {
			service = context.getBean(LoginService.class);
			res = service.login(request);			
		} catch (Exception e) {
			log.error(e.getStackTrace());
			return ResponseEntity
					.status(HttpStatus.FORBIDDEN)
					.build();
		}
		return ResponseEntity.ok(res);
	}
}
