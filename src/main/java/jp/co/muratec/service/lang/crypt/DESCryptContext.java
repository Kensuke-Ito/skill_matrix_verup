package jp.co.muratec.service.lang.crypt;

import java.security.InvalidKeyException;
import java.security.spec.AlgorithmParameterSpec;
import java.security.spec.KeySpec;

import javax.crypto.spec.DESKeySpec;
import javax.crypto.spec.IvParameterSpec;

public class DESCryptContext implements CryptContext {

	public byte[] key;

	String algorithm = "DES";
	String transformation = "DES/CBC/NoPadding";
    KeySpec keySpec = null;
    AlgorithmParameterSpec params = null;

	public DESCryptContext(byte[] key) {
		this.key = key;

		try {
			keySpec = new DESKeySpec(key);
		} catch (InvalidKeyException e) {
			// TODO 自動生成された catch ブロック
			e.printStackTrace();
		}

		byte[] arg0 = {0, 0, 0, 0, 0, 0, 0, 0};
		params = new IvParameterSpec(arg0);
	}
}
