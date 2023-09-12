package jp.co.muratec.service.lang.crypt;

import java.security.spec.AlgorithmParameterSpec;
import java.security.spec.KeySpec;

public interface CryptContext {
	String algorithm = null;
	String transformation = null;
	KeySpec keySpec = null;
	AlgorithmParameterSpec params =null;
}
