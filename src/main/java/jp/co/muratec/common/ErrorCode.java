package jp.co.muratec.common;

public enum ErrorCode {
	ParamInvalid("E01"),
	InvalidUserHash("E02"),
	AuthenFail("E03"),
	CheckParamExist("E04"),
	MasterNotSet("E05"),
	UserExists("E06"),
	RepassReset("E09"),
	MailExists("E07"),
	AccountLock("E08"),
	ExpirationInvalid("E10"),
	FailedCountInvalid("E11"),
	Exception("E99"), 
	DBException("E98"),
	Registerd("E06"),
	CanNotChange("E07"),
	;

	private String errorCd;

	private ErrorCode(String errorCd) {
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
	public static ErrorCode getValue(String errorCd) {
		for (ErrorCode dow : ErrorCode.values()) {
			if (dow.toString().equalsIgnoreCase(errorCd)) {
				return dow;
			}
		}

		return null;
	}
}
