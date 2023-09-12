package jp.co.muratec.service.lang.crypt;

import java.security.NoSuchAlgorithmException;
import java.security.spec.AlgorithmParameterSpec;
import java.security.spec.KeySpec;

import javax.crypto.Cipher;
import javax.crypto.NoSuchPaddingException;
import javax.crypto.SecretKeyFactory;

public class Decrypter implements Crypter, CryptContext {

	String algorithm = null;
	String transformation = null;
    KeySpec keySpec = null;
    AlgorithmParameterSpec params = null;
	Cipher cipher = null;
	SecretKeyFactory secretKeyFactory = null;
	int mode = Cipher.DECRYPT_MODE;

	public Decrypter(DESCryptContext cc) {
		algorithm = cc.algorithm;
		transformation = cc.transformation;
		keySpec = cc.keySpec;
		params = cc.params;

		try {
			cipher = Cipher.getInstance(cc.transformation);
		} catch (NoSuchAlgorithmException | NoSuchPaddingException e) {
			// TODO 自動生成された catch ブロック
			e.printStackTrace();
		}

		try {
			secretKeyFactory = SecretKeyFactory.getInstance(cc.algorithm);
		} catch (NoSuchAlgorithmException e) {
			// TODO 自動生成された catch ブロック
			e.printStackTrace();
		}
	}

}
