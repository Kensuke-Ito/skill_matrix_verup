package jp.co.muratec.Util.service;

import java.util.List;

import java.util.stream.*;

/*Integer型の操作を支援*/
public class IntegerUtil {
	
	/* 2整数値間の値をリストアップします。 
	* isIncludeMinValue:最小値自身をリストに含めるか
	* isIncludeMaxCalue:最大値自身をリストに含めるか
	*/
	public List<Integer> RangeList(int MinValue, int MaxCalue, boolean isIncludeMinValue, boolean isIncludeMaxCalue){
		if(!isIncludeMinValue){MinValue++;}
		if(!isIncludeMaxCalue){MaxCalue--;}

		return RangeList(MinValue, MaxCalue);
	}
	
	/* 2整数値間の値をリストアップします。*/
	public List<Integer> RangeList(int MinValue, int MaxCalue){
		return IntStream.rangeClosed(MinValue, MaxCalue)
					.boxed().collect(Collectors.toList());
	}
    
}