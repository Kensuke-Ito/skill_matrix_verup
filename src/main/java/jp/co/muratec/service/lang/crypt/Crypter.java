package jp.co.muratec.service.lang.crypt;

import javax.crypto.Cipher;
import javax.crypto.SecretKeyFactory;

public interface Crypter extends CryptContext {
	Cipher cipher = null;
	SecretKeyFactory secretKeyFactory = null;
	int mode = 0;

}
