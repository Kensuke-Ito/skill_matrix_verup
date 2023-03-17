package jp.co.muratec.common;

public enum Tip {
	ParamInvalid("パラメーター無効"), 
	InvalidUserHash("ユーザハッシュ無効"),
	AuthenFail("認証失敗"),
	CheckParamExist("存在チェックエラー"),
	MasterNotSet("マスタ未設定"),
	UserExists("ユーザ名重複"),
	RepassReset("パスワードリセット失敗"),
	MailExists("メールアドレス重複"),
	AccountLock("アカウントロック"),
	ExpirationInvalid("ワンタイムパスワードの有効期限切れ"),
	FailedCountInvalid("ワンタイムパスワードの複数回入力ミス"),
	Exception("'システムエラーが発生しました。"), 
	DBException("DB例外エラー")
	;

	private String errorCd;

	private Tip(String errorCd) {
		this.errorCd = errorCd;
	}

	/**
	 * Get custom value
	 */
	public String toString() {
		return this.errorCd;
	}

	/**
	 * Based on custom value to enum
	 * 
	 * @param apiStatusCd
	 * @return
	 */
	public static Tip getValue(String errorCd) {
		for (Tip dow : Tip.values()) {
			if (dow.toString().equalsIgnoreCase(errorCd)) {
				return dow;
			}
		}

		return null;
	}
}
