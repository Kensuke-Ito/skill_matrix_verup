create or replace TRIGGER "CSG"."TRIGGER_CSG03_STD" 
    BEFORE INSERT OR UPDATE ON CSG03
    FOR EACH ROW
BEGIN
    IF INSERTING THEN
        /*
        :NEW.LV_SEQNO := CSG03_SEQNO.nextval;
        */
        :NEW.DYSET := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    ELSE
        :NEW.DYUPD := TO_CHAR(sysdate,'YYYYMMDDHH24MISS');
    END IF;
END
/