package jp.co.muratec.service.lang.crypt;

public class MurataHackSpacePadding {

	private int blockSize = 0;

	public MurataHackSpacePadding(int blockSize) {
		this.blockSize = blockSize;
	}

	public byte[] apply(byte[] ciphertext) {
		int padding = blockSize - ciphertext.length % blockSize;

		byte[] result = new byte[ciphertext.length + padding];

		System.arraycopy(ciphertext, 0, result, 0, ciphertext.length);

		for(int i = 0; i < padding; i++) {
			result[ciphertext.length + i] = 0x20;
		}

		return result;
	}

}
