--------------------------------------------------------------------------------
-- CSG.CSGM04 のレイアウト変更
--   2020/11/06 ncre858007
--------------------------------------------------------------------------------


-- 新テーブルの作成
create table CSG."$$CSGM04" (
  SYAINSEQ NUMBER(12, 0)
  , SYAIN VARCHAR2(10) not null
  , BUSYONO NUMBER(5, 0) not null
  , BUSYONO2 NUMBER(5, 0)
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
insert /*+ APPEND */ into CSG."$$CSGM04"(SYAIN, BUSYONO, BUSYONO2, DYSET, DYUPD, USRSET, USRUPD, PRGUPD)
  select old.SYAIN, old.BUSYONO, old.BUSYONO2, old.DYSET, old.DYUPD, old.USRSET, old.USRUPD, old.PRGUPD from CSG.CSGM04 old
/


-- 元テーブルの削除
drop table CSG.CSGM04 cascade constraints
/


-- 新テーブルをリネームして元テーブル名に変更
alter table CSG."$$CSGM04" rename to CSGM04
/


-- インデックスとユニーク制約の作成
create unique index CSG.CSGM04_UNIQUE on CSG.CSGM04(SYAIN)
/


-- コメントの作成
comment on table CSG.CSGM04 is '社員マスタ'
/

comment on column CSG.CSGM04.SYAINSEQ is '社員管理番号'
/

comment on column CSG.CSGM04.SYAIN is '社員番号'
/

comment on column CSG.CSGM04.BUSYONO is '拠点/部署No'
/

comment on column CSG.CSGM04.BUSYONO2 is '拠点/部署No2'
/

comment on column CSG.CSGM04.DYSET is '登録日時'
/

comment on column CSG.CSGM04.DYUPD is '更新日時'
/

comment on column CSG.CSGM04.USRSET is '登録ユーザーID'
/

comment on column CSG.CSGM04.USRUPD is '更新ユーザーID'
/

comment on column CSG.CSGM04.PRGUPD is '更新プログラムID'
/


-- その他のDDL
CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM04_STD" 
    BEFORE INSERT OR UPDATE ON CSGM04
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
UPDATE CSGM04
SET SYAINSEQ = rownum;



--NULL制約追加
ALTER TABLE CSGM04  
MODIFY (SYAINSEQ NOT NULL);

--主キー再作成
ALTER TABLE CSGM04
ADD CONSTRAINT CSGM04_PRIMARY PRIMARY KEY 
(
  SYAINSEQ 
)
USING INDEX 
(
    CREATE UNIQUE INDEX CSGM04_PRIMARY ON CSGM04 (SYAINSEQ ASC) 
)
ENABLE;

--ユニーク制約作成
ALTER TABLE CSGM04
ADD CONSTRAINT CSGM04_UNIQUE UNIQUE 
(
  SYAIN 
)
USING INDEX CSG.CSGM04_UNIQUE
ENABLE;



--シーケンス作成
   CREATE SEQUENCE  "CSG"."CSGM04_SEQNO"  MINVALUE 1 MAXVALUE 999999999999 INCREMENT BY 1 START WITH 1 CACHE 20 NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;

