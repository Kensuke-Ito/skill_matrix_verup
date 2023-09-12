package jp.co.muratec.service.lang.crypt;

import java.security.InvalidAlgorithmParameterException;
import java.security.InvalidKeyException;
import java.security.spec.AlgorithmParameterSpec;
import java.security.spec.InvalidKeySpecException;
import java.security.spec.KeySpec;

import javax.crypto.BadPaddingException;
import javax.crypto.Cipher;
import javax.crypto.IllegalBlockSizeException;
import javax.crypto.SecretKey;
import javax.crypto.SecretKeyFactory;

public class CryptTransfer implements Crypter {

	String algorithm = null;
	String transformation = null;
    KeySpec keySpec = null;
    AlgorithmParameterSpec params = null;
	Cipher cipher = null;
	SecretKeyFactory secretKeyFactory = null;
	int mode = 0;

	public CryptTransfer(Decrypter c) {
		algorithm = c.algorithm;
		transformation = c.transformation;
		keySpec = c.keySpec;
		params = c.params;
		cipher = c.cipher;
		secretKeyFactory = c.secretKeyFactory;
		mode = c.mode;
	}

	public CryptTransfer(Encrypter c) {
		algorithm = c.algorithm;
		transformation = c.transformation;
		keySpec = c.keySpec;
		params = c.params;
		cipher = c.cipher;
		secretKeyFactory = c.secretKeyFactory;
		mode = c.mode;
	}

	public byte[] transform(byte[] bytes) {
		SecretKey secretKey = null;
		try {
			secretKey = secretKeyFactory.generateSecret(keySpec);
		} catch (InvalidKeySpecException e) {
			// TODO 自動生成された catch ブロック
			e.printStackTrace();
		}

		try {
			cipher.init(mode, secretKey, params);
		} catch (InvalidKeyException | InvalidAlgorithmParameterException e) {
			// TODO 自動生成された catch ブロック
			e.printStackTrace();
		}

		byte[] result = null;
		try {
			result = cipher.doFinal(bytes);
		} catch (IllegalBlockSizeException | BadPaddingException e) {
			// TODO 自動生成された catch ブロック
			e.printStackTrace();
		}

		return result;
	}
}
