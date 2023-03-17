package jp.co.muratec.Util.service;

import java.io.IOException;

import javax.servlet.http.HttpServletResponse;

import org.springframework.web.util.UriUtils;

import java.nio.charset.StandardCharsets;

//responseヘッダの設定
public class responseDefineUtil {

    //ファイルダウンロード用response
    public HttpServletResponse fileResponseDefine(
            HttpServletResponse response,
            String FileName
    ) throws IOException{
        return fileResponseDefine(response, FileName, "application/octet-stream");
    }

    //ファイルダウンロード用response
    public HttpServletResponse fileResponseDefine(
            HttpServletResponse response,
            String FileName,
            String ContentType
    ) throws IOException{
        final String CONTENT_DISPOSITION_FORMAT = "attachment; filename=\"%s\"; filename*=UTF-8''%s";

        final String headerValue =
                String.format(
                        CONTENT_DISPOSITION_FORMAT,
                        FileName,
                        UriUtils.encode(FileName, StandardCharsets.UTF_8.name()));
        response.addHeader("Content-Disposition", "attachment; filename=" + headerValue);
        response.addHeader("Content-Type", ContentType);

        return response;
    }
}