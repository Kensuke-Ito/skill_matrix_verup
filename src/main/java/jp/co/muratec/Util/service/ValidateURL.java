package jp.co.muratec.Util.service;

import java.io.IOException;
import java.net.URL;

public class ValidateURL {

	  public boolean decideProtocol(URL url) throws IOException {
          if ("https".equals(url.getProtocol())) { 
              // It is https
        	  return true;
          } else if ("http".equals(url.getProtocol())) {
              // It is http
        	  return true;
          }
          return false;
  }
	  
	  
}
