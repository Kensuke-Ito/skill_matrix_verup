package jp.co.muratec.service;


public class ServiceBase {
	
	public String searchStringCushion(String val, matchType type) throws Exception {
		//matchType type  = matchType.partial;
		if(
			val != null &&
			val.equals("") == false
		) {
			switch(type){
				case exact :
					return val;
				case prefix :
					return (val + "%");
				case backward :
					return ("%" + val);
				case partial :
					return ("%" + val + "%");
				default :
					throw new Exception();
			}
		}else {
			return null;
		}
	}
	
	/**
	 * 検索タイプ
	 */
	protected enum matchType{
		/**
		 * 完全一致
		 */
		exact,
		/**
		 * 前方一致
		 */
		prefix,
		/**
		 * 後方一致
		 */
		backward,
		/**
		 * 部分一致
		 */
		partial,
	}
	
}
