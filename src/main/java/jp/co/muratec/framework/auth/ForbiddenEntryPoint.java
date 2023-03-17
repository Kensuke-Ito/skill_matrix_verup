package jp.co.muratec.framework.auth;

import java.io.IOException;

import javax.servlet.RequestDispatcher;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.authentication.Http403ForbiddenEntryPoint;

public class ForbiddenEntryPoint extends Http403ForbiddenEntryPoint {
	
	@Override
	public void commence(HttpServletRequest request, HttpServletResponse response, AuthenticationException authException)
			throws IOException, ServletException {
		if (request.getServletPath().startsWith("/api/")) {
			super.commence(request, response, authException);
		} else {
			RequestDispatcher dispatcher = request.getRequestDispatcher("/autherror");
			dispatcher.forward(request, response);
		}
	}
}
