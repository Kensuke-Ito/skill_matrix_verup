package jp.co.muratec.common.swagger;

import org.springframework.context.annotation.Profile;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
//import org.springframework.web.bind.annotation.RestController;
import org.springframework.stereotype.Controller;
import org.springframework.web.util.UriComponentsBuilder;


/**
 * SwaggerによるAPI仕様書自動生成画面の制御
 * apllication.properties = devCREを使用しない場合はトップページにリダイレクト
 */
@RequestMapping(value = {
    //表示系
    "swagger-ui.html", 
    "/webjars/springfox-swagger-ui",
    "/webjars/springfox-swagger-ui/*",
    "/webjars/springfox-swagger-ui/*/*",
    //処理系
    "/v2/api-docs",
    "/configuration", 
    "/configuration/*", 
    "/swagger-resources"
}, method = RequestMethod.GET)
@Profile("!devCRE")
@Controller
public class DisableSwaggerUiController {
    /**
     * swagger関連はトップページリダイレクト
     */
    @RequestMapping
    public String DisableSwagger(UriComponentsBuilder builder) {
        return "redirect:/";
    }
}




