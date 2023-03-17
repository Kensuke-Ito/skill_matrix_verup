package jp.co.muratec.Util.domain;

@SuppressWarnings("serial")
public class UsedFileNameException extends Exception{

	/**
	 * ファイル操作時に、操作後のファイル名またはフォルダ名が存在する場合に使用する 
	 */
	public UsedFileNameException(){
		super("The specified file name is already in use.");
	}
}