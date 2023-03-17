package jp.co.muratec.exception;

@SuppressWarnings("serial")
public class UserNotRegisteredException extends Exception{

	/**
	 * 評価者マスタ画面で、指定された社員番号が本システムの対象となっていない場合の例外
	*/
	public UserNotRegisteredException(){
		super("The user you specified is not target . If you see, register the user with this system.");
	}
}