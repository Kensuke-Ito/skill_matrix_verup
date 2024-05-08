--------------------------------------------------------
--  ÉtÉ@ÉCÉãÇçÏê¨ÇµÇ‹ÇµÇΩ - ñÿójì˙-10åé-29-2020   
--------------------------------------------------------
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSG01_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSG01_STD" 
    BEFORE INSERT OR UPDATE ON CSG01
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
ALTER TRIGGER "CSG"."TRIGGER_CSG01_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSG02_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSG02_STD" 
    BEFORE INSERT OR UPDATE ON CSG02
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
ALTER TRIGGER "CSG"."TRIGGER_CSG02_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM01_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM01_STD" 
    BEFORE INSERT OR UPDATE ON CSGM01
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
ALTER TRIGGER "CSG"."TRIGGER_CSGM01_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM02_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM02_STD" 
    BEFORE INSERT OR UPDATE ON CSGM02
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
ALTER TRIGGER "CSG"."TRIGGER_CSGM02_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM03_STD
--------------------------------------------------------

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
ALTER TRIGGER "CSG"."TRIGGER_CSGM03_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM04_STD
--------------------------------------------------------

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
ALTER TRIGGER "CSG"."TRIGGER_CSGM04_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM05_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM05_STD" 
    BEFORE INSERT OR UPDATE ON CSGM05
    FOR EACH ROW
BEGIN
    IF INSERTING THEN
        /*
        :NEW.SYAIN := GET_PARTNER_SYAIN(CSGM05_SEQNO.nextval);
        */
        :NEW.DYSET := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    ELSE
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    END IF;
END;
/
ALTER TRIGGER "CSG"."TRIGGER_CSGM05_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM06_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM06_STD" 
    BEFORE INSERT OR UPDATE ON CSGM06
    FOR EACH ROW
BEGIN
    IF INSERTING THEN
        /*
        :NEW.BUSYONO := CSGM06_SEQNO.nextval;
        */
        :NEW.DYSET := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    ELSE
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    END IF;
END;
/
ALTER TRIGGER "CSG"."TRIGGER_CSGM06_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM07_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM07_STD" 
    BEFORE INSERT OR UPDATE ON CSGM07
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
ALTER TRIGGER "CSG"."TRIGGER_CSGM07_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM08_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM08_STD" 
    BEFORE INSERT OR UPDATE ON CSGM08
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
ALTER TRIGGER "CSG"."TRIGGER_CSGM08_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM09_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM09_STD" 
    BEFORE INSERT OR UPDATE ON CSGM09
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
ALTER TRIGGER "CSG"."TRIGGER_CSGM09_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM10_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM10_STD" 
    BEFORE INSERT OR UPDATE ON CSGM10
    FOR EACH ROW
BEGIN
    IF INSERTING THEN
        /*
        :NEW.LC_CD := CSGM10_SEQNO.nextval;
        */
        :NEW.DYSET := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    ELSE
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    END IF;
END;
/
ALTER TRIGGER "CSG"."TRIGGER_CSGM10_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM11_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM11_STD" 
    BEFORE INSERT OR UPDATE ON CSGM11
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
ALTER TRIGGER "CSG"."TRIGGER_CSGM11_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM12_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM12_STD" 
    BEFORE INSERT OR UPDATE ON CSGM12
    FOR EACH ROW
BEGIN
    IF INSERTING THEN
        /*
        :NEW.CLS_CD := CSGM12_SEQNO.nextval;
        */
        :NEW.DYSET := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    ELSE
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    END IF;
END;
/
ALTER TRIGGER "CSG"."TRIGGER_CSGM12_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM13_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM13_STD" 
    BEFORE INSERT OR UPDATE ON CSGM13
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
ALTER TRIGGER "CSG"."TRIGGER_CSGM13_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM14_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM14_STD" 
    BEFORE INSERT OR UPDATE ON CSGM14
    FOR EACH ROW
BEGIN
    IF INSERTING THEN
        /*
        :NEW.MDL_CD := CSGM14_SEQNO.nextval;
        */
        :NEW.DYSET := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    ELSE
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    END IF;
END;
/
ALTER TRIGGER "CSG"."TRIGGER_CSGM14_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM15_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM15_STD" 
    BEFORE INSERT OR UPDATE ON CSGM15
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
ALTER TRIGGER "CSG"."TRIGGER_CSGM15_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM16_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM16_STD" 
    BEFORE INSERT OR UPDATE ON CSGM16
    FOR EACH ROW
BEGIN
    IF INSERTING THEN
        /*
        :NEW.WRK_CD := CSGM16_SEQNO.nextval;
        */
        :NEW.DYSET := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    ELSE
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    END IF;
END;
/
ALTER TRIGGER "CSG"."TRIGGER_CSGM16_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM17_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM17_STD" 
    BEFORE INSERT OR UPDATE ON CSGM17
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
ALTER TRIGGER "CSG"."TRIGGER_CSGM17_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM18_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM18_STD" 
    BEFORE INSERT OR UPDATE ON CSGM18
    FOR EACH ROW
BEGIN
    IF INSERTING THEN
        /*
        :NEW.PT_CD := CSGM18_SEQNO.nextval;
        */
        :NEW.DYSET := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    ELSE
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    END IF;
END;
/
ALTER TRIGGER "CSG"."TRIGGER_CSGM18_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM19_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM19_STD" 
    BEFORE INSERT OR UPDATE ON CSGM19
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
ALTER TRIGGER "CSG"."TRIGGER_CSGM19_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM20_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM20_STD" 
    BEFORE INSERT OR UPDATE ON CSGM20
    FOR EACH ROW
BEGIN
    IF INSERTING THEN
        /*
        :NEW.SKL_CD := CSGM20_SEQNO.nextval;
        */
        :NEW.DYSET := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    ELSE
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    END IF;
END;
/
ALTER TRIGGER "CSG"."TRIGGER_CSGM20_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM21_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM21_STD" 
    BEFORE INSERT OR UPDATE ON CSGM21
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
ALTER TRIGGER "CSG"."TRIGGER_CSGM21_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_CSGM22_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_CSGM22_STD" 
    BEFORE INSERT OR UPDATE ON CSGM22
    FOR EACH ROW
BEGIN
    IF INSERTING THEN
        /*
        :NEW.LV_SEQNO := CSGM22_SEQNO.nextval;
        */
        :NEW.DYSET := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    ELSE
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    END IF;
END;
/
ALTER TRIGGER "CSG"."TRIGGER_CSGM22_STD" ENABLE;
--------------------------------------------------------
--  DDL for Trigger TRIGGER_MAILSEND_STD
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE TRIGGER "CSG"."TRIGGER_MAILSEND_STD" 
    BEFORE INSERT OR UPDATE ON CSG.MAILSEND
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
ALTER TRIGGER "CSG"."TRIGGER_MAILSEND_STD" ENABLE;
