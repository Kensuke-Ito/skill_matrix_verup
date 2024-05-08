/*
トレーニング情報の格納用列を追加
*/
ALTER TABLE CSG02 
ADD (TRNG NUMBER(1) DEFAULT 0 )
/

COMMENT ON COLUMN CSG02.TRNG IS 'トレーニング(0:未チェック 1:チェック済)'
/
