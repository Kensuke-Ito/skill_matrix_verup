package jp.co.muratec.exception;

@SuppressWarnings("serial")
public class SkillEditDataNotFoundException extends Exception{

	/**
	 * 個人スキル入力画面で、表示すべきデータが存在しない場合の例外処理 
	*/
	public SkillEditDataNotFoundException(){
		super("The user data you specified is not found. If you see, register the user with this system.");
	}
}