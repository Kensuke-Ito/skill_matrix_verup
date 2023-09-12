package jp.co.muratec.service.lang.crypt;

import java.util.Arrays;

public class MurataHackSpaceUnPadding {

	public byte[] apply(byte[] origData) {
		int index = origData.length - 1;
		byte space = 0x20;
		for(int i = index; i > -1; i--) {
			if(origData[i] != space) {
				index = i;
				break;
			}
		}

		byte[] result = index < origData.length -1 ? Arrays.copyOfRange(origData, 0, index + 1) : origData;

		return result;
	}
}
