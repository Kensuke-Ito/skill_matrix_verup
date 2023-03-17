package jp.co.muratec.exception;

@SuppressWarnings("serial")
public class UserNotExistsException extends Exception{

	/**
	 * 指定された社員番号がコラボシステムの対象となっていない場合の例外
	*/
	public UserNotExistsException(){
		super("The user you specified is not found . If you see, register the user with collabo system.");
	}
}