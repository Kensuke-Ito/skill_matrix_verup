package jp.co.muratec.service.lang.crypt;

import java.nio.charset.Charset;

import org.apache.commons.codec.binary.Hex;
import org.springframework.stereotype.Service;

@Service
public class CryptService {

//	@Autowired
//	@Value("${crypt.key")
//	String cryptKey;

	private final DESCryptContext cryptContext;

	public CryptService() {
		//cryptContext = new DESCryptContext(cryptKey.getBytes());
		cryptContext = new DESCryptContext("MURATALA".getBytes());
	}

	public String encrypt(String value) {
		Encrypter encrypter = new Encrypter(cryptContext);
		byte[] bytes = value.getBytes();
		bytes = new MurataHackSpacePadding(encrypter.cipher.getBlockSize()).apply(bytes);
		byte[] data = new CryptTransfer(encrypter).transform(bytes);
		return String.valueOf(Hex.encodeHex(data));
	}

	public String decrypt(String value) throws Exception {
		Decrypter decrypter = new Decrypter(cryptContext);
		byte[] bytes = Hex.decodeHex(value.toCharArray());
		byte[] data = new CryptTransfer(decrypter).transform(bytes);
		data = new MurataHackSpaceUnPadding().apply(data);
		return new String(data, Charset.defaultCharset());
	}
}
