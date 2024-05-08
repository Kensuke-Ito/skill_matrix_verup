create table CSG04 (
  BUSYONO VARCHAR2(5) not null
  , CRTMETHOD NUMBER(1, 0) not null
  , DYEXE VARCHAR2(4)
  , DYSET VARCHAR2(14)
  , DYUPD VARCHAR2(14)
  , USRSET VARCHAR2(10)
  , USRUPD VARCHAR2(10)
  , PRGUPD VARCHAR2(10)
  , primary key (BUSYONO)
)
/
comment on table CSG04 is '来期スキル設定'
/

comment on column CSG04.BUSYONO is '拠点/部署No'
/

comment on column CSG04.CRTMETHOD is '実施方法'
/

comment on column CSG04.DYEXE is 'リセット日付'
/

comment on column CSG04.DYSET is '登録日時'
/

comment on column CSG04.DYUPD is '更新日時'
/

comment on column CSG04.USRSET is '登録ユーザーID'
/

comment on column CSG04.USRUPD is '更新ユーザーID'
/

comment on column CSG04.PRGUPD is '更新プログラムID'
/

