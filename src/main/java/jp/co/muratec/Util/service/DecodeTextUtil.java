package jp.co.muratec.Util.service;

import java.nio.charset.StandardCharsets;
import java.nio.charset.Charset;

/**
 * 文字化けを元に戻す処理
 */
public class DecodeTextUtil {

    /** propertiesファイルに記載した日本語を読み取るための変換処理 */
	public static String decodeProperties(String str){
        return 
            _decodeStr(
                str, 
                StandardCharsets.ISO_8859_1, 
                StandardCharsets.UTF_8
            );
    }

    /** 文字コード変換 */
	public static String decodeStr(String str, Charset beforeEncode, Charset afterEncode){
        return 
            _decodeStr(
                str, 
                beforeEncode, 
                afterEncode
            );
    }
    /** 文字コード変換 */
	public static String decodeStr(String str, Charset afterEncode) throws Exception{
        return 
            _decodeStr(
                str, 
                examineEncode(str), 
                afterEncode
            );
    }

    private static String _decodeStr(
        String str, 
        Charset beforeEncode,
        Charset afterEncode
    ){
        try{
            byte[] byteData = str.getBytes(beforeEncode);
            return new String(byteData, afterEncode);
        }catch(Exception e){
            return str;
        }
    }

    /** 文字列のエンコード確認 
     * UTF8, UTF16, ISO8859-1, UTF16BE, UTF16LE, US-ASCII, Shift_JIS の判別を行う
    */
    //private static Charset examineEncode(
    public static Charset examineEncode(
        String str
    ) throws Exception{
        if(checkEncode(str, StandardCharsets.UTF_8)){
            return StandardCharsets.UTF_8;
        }else if(checkEncode(str, StandardCharsets.UTF_16)){
            return StandardCharsets.UTF_16;
        }else if(checkEncode(str, StandardCharsets.ISO_8859_1)){
            return StandardCharsets.ISO_8859_1;
        }else if(checkEncode(str, StandardCharsets.UTF_16BE)){
            return StandardCharsets.UTF_16BE;
        }else if(checkEncode(str, StandardCharsets.UTF_16LE)){
            return StandardCharsets.UTF_16LE;
        }else if(checkEncode(str, StandardCharsets.US_ASCII)){
            return StandardCharsets.US_ASCII;
        }else if(checkEncode(str, Charset.forName("Shift_JIS"))){
            return Charset.forName("Shift_JIS");
            
        }else{
            throw new IllegalArgumentException("unknown encoding.");
        }
    }

    /** 
     * 文字コード確認
     * （指定した文字コードで再変換したら元の文字列に戻る ＝ その文字コードでエンコードされている）
     */
    private static boolean checkEncode(String str, Charset encodeType){
        byte[] b = str.getBytes(encodeType);
        return str.equals(new String(b));
    }


}
