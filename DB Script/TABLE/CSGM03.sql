--------------------------------------------------------------------------------
-- CSG.CSGM03 のレイアウト変更
--   2020/11/06 ncre858007
--------------------------------------------------------------------------------


-- 新テーブルの作成
create table CSG."$$CSGM03" (
  EVALSEQ NUMBER(12, 0)
  , SYAIN VARCHAR2(10)
  , BUSYONO NUMBER(5, 0)
  , ODR NUMBER(3, 0) default 0
  , DYSET VARCHAR2(14)
  , DYUPD VARCHAR2(14)
  , USRSET VARCHAR2(10)
  , USRUPD VARCHAR2(10)
  , PRGUPD VARCHAR2(10)
)
  pctfree 10
  initrans 1
  maxtrans 1
  logging
  storage (
    initial 65536
    next 1048576
    minextents 1
    maxextents 2147483645
  )
  tablespace "USERS"
/


-- 新テーブルへデータ投入
insert /*+ APPEND */ into CSG."$$CSGM03"(SYAIN, BUSYONO, ODR, DYSET, DYUPD, USRSET, USRUPD, PRGUPD)
  select old.SYAIN, old.BUSYONO, old.ODR, old.DYSET, old.DYUPD, old.USRSET, old.USRUPD, old.PRGUPD from CSG.CSGM03 old
/


-- 元テーブルの削除
drop table CSG.CSGM03 cascade constraints
/


-- 新テーブルをリネームして元テーブル名に変更
alter table CSG."$$CSGM03" rename to CSGM03
/


-- インデックスとユニーク制約の作成
create unique index CSG.CSGM03_PRIMARY on CSG.CSGM03(SYAIN,BUSYONO)
/


-- コメントの作成
comment on table CSG.CSGM03 is '評価者マスタ'
/

comment on column CSG.CSGM03.EVALSEQ is '評価者管理番号'
/

comment on column CSG.CSGM03.SYAIN is '評価者社員番号'
/

comment on column CSG.CSGM03.BUSYONO is '評価対象拠点/部署No'
/

comment on column CSG.CSGM03.ODR is '表示順'
/

comment on column CSG.CSGM03.DYSET is '登録日時'
/

comment on column CSG.CSGM03.DYUPD is '更新日時'
/

comment on column CSG.CSGM03.USRSET is '登録ユーザーID'
/

comment on column CSG.CSGM03.USRUPD is '更新ユーザーID'
/

comment on column CSG.CSGM03.PRGUPD is '更新プログラムID'
/


-- その他のDDL
CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM03_STD" 
    BEFORE INSERT OR UPDATE ON CSGM03
    FOR EACH ROW
BEGIN
    IF INSERTING THEN
        :NEW.DYSET := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    ELSE
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    END IF;
END;
/


--主キーデータ作成
UPDATE CSGM03
SET EVALSEQ = rownum;





--NULL制約追加
ALTER TABLE CSGM03  
MODIFY (EVALSEQ NOT NULL);
ALTER TABLE CSGM03  
MODIFY (SYAIN NOT NULL);
ALTER TABLE CSGM03  
MODIFY (BUSYONO NOT NULL);

--旧主キーインデックスをユニークキーインデックスに変更
ALTER INDEX CSGM03_PRIMARY 
RENAME TO CSGM03_UNIQUE;

--主キー再作成
ALTER TABLE CSGM03
ADD CONSTRAINT CSGM03_PRIMARY PRIMARY KEY 
(
  EVALSEQ 
)
USING INDEX 
(
    CREATE UNIQUE INDEX CSGM03_PRIMARY ON CSGM03 (EVALSEQ ASC) 
)
 ENABLE;

--ユニーク制約作成
ALTER TABLE CSGM03
ADD CONSTRAINT CSGM03_UNIQUE UNIQUE 
(
  SYAIN 
, BUSYONO 
)
USING INDEX CSG.CSGM03_UNIQUE
ENABLE;



--シーケンス作成
CREATE SEQUENCE CSGM03_SEQNO INCREMENT BY 1 MAXVALUE 999999999999 MINVALUE 1 CACHE 20;


