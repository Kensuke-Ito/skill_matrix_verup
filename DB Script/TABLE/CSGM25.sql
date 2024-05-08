CREATE TABLE CSGM25( 
    MDL_CD NUMBER(12, 0)
    , LC_CD NUMBER(12, 0)
    , DYSET VARCHAR2(14)
    , DYUPD VARCHAR2(14)
    , USRSET VARCHAR2(10)
    , USRUPD VARCHAR2(10)
    , PRGUPD VARCHAR2(10)
    , CONSTRAINT CSGM25_UK PRIMARY KEY (MDL_CD, LC_CD)
)
/
comment on table CSG.CSGM25 is 'LC'
/
comment on column CSG.CSGM25.MDL_CD is '機種コード'
/
comment on column CSG.CSGM25.LC_CD is 'LCコード'
/
comment on column CSG.CSGM25.DYSET is '登録日時'
/
comment on column CSG.CSGM25.DYUPD is '更新日時'
/
comment on column CSG.CSGM25.USRSET is '登録ユーザーID'
/
comment on column CSG.CSGM25.USRUPD is '更新ユーザーID'
/
comment on column CSG.CSGM25.PRGUPD is '更新プログラムID'
/

