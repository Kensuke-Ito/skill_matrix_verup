package jp.co.muratec.mapper.common;

import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface UserMapper{
    String getUserName_to_Seq();
}
