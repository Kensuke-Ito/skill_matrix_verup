package jp.co.muratec.Util.service;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;

import org.apache.log4j.Logger;

/*List操作支援*/
public class ListUtil<T> {
	
	Logger log = Logger.getLogger(this.getClass());

	/* 
	* リストから、順序を保ったまま重複要素を削除します。
	* 重複している要素は2要素目以降が削除されます。
	*/
	public List<T> Distinct(List<T> itemList) {
		List<T> _result = new ArrayList<>(itemList);
		try{
			_result = new ArrayList<>(new LinkedHashSet<>(_result));
		}catch(Exception e){
			log.error(e.getStackTrace());
			_result = itemList;
		}

		return _result;
	}

	/* 
	* 同一の型Tを持つリストの差集合を作成します。
	* 第一引数の要素から第二引数の要素が除外されます。
	*/
	public List<T> Subtract(List<T> itemList1, List<T> itemList2)throws Exception {
		List<T> _result = new ArrayList<>(itemList1);
		try{
			if(itemList2 != null && itemList2.size() > 0){
				_result.removeAll(itemList2);
			}
		}catch(Exception e){
			log.error(e.getStackTrace());
			_result = itemList1;
		}
		return _result;
	}

	/* 
	* 同一の型Tを持つリストの積集合を作成します。
	*/
	public List<T> Intersect(List<T> itemList1, List<T> itemList2)throws Exception {
		//リスト自体に変更を加えるためコピーを作成
		List<T> _result = null;
		try{
			if(itemList1 != null && itemList1.size() > 0){
				_result = new ArrayList<>(itemList1);

				if(itemList2 != null && itemList2.size() > 0){
					_result.retainAll(itemList2);
				}else{
					_result = null;
				}
			}
		}catch(Exception e){
			log.error(e.getStackTrace());
			_result = null;
		}

		return _result;
	}

/*
	・「Collection」にメソッドを追加したinteface実装(extCollection)
	・「ListやHash、Array」と「extCollection」を継承するextXXX実装

	public void XXX_(List<T> Target)throws Exception {
		Function<String, String> aa = (String -> String);
		List<T> YYY = aaa(Target, aa);
	}



	public List<T> aaa(List<T> Target, Function<String, String> func)throws Exception {
		//リスト自体に変更を加えるためコピーを作成
		List<T> _result = null;
		Stream strm = Target.stream();
		strm.forEach(t -> System.out.println("abc"));
		Function<String, String> aa = (String -> String);
		strm = strm.map(t -> func.apply("abc"));

		return _result;
	}
*/
    
}