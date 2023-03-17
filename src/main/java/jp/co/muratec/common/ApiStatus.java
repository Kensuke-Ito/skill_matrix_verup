package jp.co.muratec.common;

public enum ApiStatus {
	Successed("200"), ParamInvalid("400"), Exception("500"), DBException("400"), InvalidVersion("400"),
	FormatInvalid("400"),SystemMasterNotSet("4"),DataPresent("400"),
	;

	private String apiStatusCd;

	private ApiStatus(String apiStatusCd) {
		this.apiStatusCd = apiStatusCd;
	}

	/**
	 * Get custom value
	 */
	public String toString() {
		return this.apiStatusCd;
	}

	/**
	 * Based on custom value to enum
	 * 
	 * @param apiStatusCd
	 * @return
	 */
	public static ApiStatus getValue(String apiStatusCd) {
		for (ApiStatus dow : ApiStatus.values()) {
			if (dow.toString().equalsIgnoreCase(apiStatusCd)) {
				return dow;
			}
		}

		return null;
	}
}