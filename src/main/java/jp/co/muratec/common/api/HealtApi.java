package jp.co.muratec.common.api;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
public class HealtApi {
    @GetMapping(value = { "/aws_healthPath" })
    @ResponseBody
    public ResponseEntity<String> healt(HttpServletRequest request, HttpServletResponse response)
            throws IOException, ServletException {
        HttpHeaders headers = new HttpHeaders();
        headers.add("Connection", "Keep-Alive");
        HttpStatus status = HttpStatus.OK;
        return new ResponseEntity<String>("I'm good.", headers, status);
    }
}
