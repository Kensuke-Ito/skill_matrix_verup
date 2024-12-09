--------------------------------------------------------
--  ファイルを作成しました - 木曜日-10月-29-2020   
--------------------------------------------------------
--------------------------------------------------------
--  DDL for View CSGV_JIGYOSYO
--------------------------------------------------------

  CREATE OR REPLACE FORCE EDITIONABLE VIEW "CSG"."CSGV_JIGYOSYO" ("JIGYOSYONO", "JIGYOSYONM", "ODR", "LANG") AS 
  SELECT 
        PSSEQ AS JIGYOSYONO
        ,PSNM AS JIGYOSYONM
        ,PSDNO AS ODR
        ,LANG
    FROM MST02
    WHERE
        PDSEQ='3001'
        AND 
        SYSTEM_ID='LSG' WITH READ ONLY
;
--------------------------------------------------------
--  DDL for View CSGV_LV
--------------------------------------------------------

  CREATE OR REPLACE FORCE EDITIONABLE VIEW "CSG"."CSGV_LV" ("MDL_CD", "WRK_CD", "LV", "REQNUM") AS 
  WITH LV_LIST(LV) AS(
    SELECT 0 
    FROM DUAL
    UNION ALL
    SELECT LV + 1
    FROM LV_LIST
    WHERE LV < 100
)

SELECT MDL_CD, WRK_CD, LV, MAX(REQNUM) AS REQNUM
FROM (
    SELECT LV_LIST.LV,X.MDL_CD, X.WRK_CD, X.REQNUM FROM (
        SELECT 
            mlv.MDL_CD
            ,X.MAX_LV
            ,mlv.LV
            ,mlv.WRK_CD
            ,mlv.REQNUM
        FROM (
            SELECT MDL_CD, WRK_CD, LV , MAX(REQNUM) AS REQNUM
            FROM (
                SELECT MDL_CD, WRK_CD, LV, REQNUM
                FROM CSGM22
                WHERE DELFLG <> '9'
                UNION ALL
                SELECT MDL_CD, WRK_CD, 1 AS LV, 0 AS REQNUM
                FROM CSGM22
                GROUP BY MDL_CD, WRK_CD
            ) X
            GROUP BY MDL_CD, WRK_CD, LV 
        ) mlv
        INNER JOIN (
            SELECT MDL_CD, MAX(LV) AS MAX_LV
            FROM CSGM22
            GROUP BY MDL_CD
        ) X
        ON
        mlv.MDL_CD = X.MDL_CD
    ) X
    left JOIN LV_LIST
    ON LV_LIST.LV <= X.MAX_LV
    where LV_LIST.lv  >= x.lv
) X
GROUP BY MDL_CD, WRK_CD, LV
ORDER BY MDL_CD, LV, WRK_CD;

   COMMENT ON TABLE "CSG"."CSGV_LV"  IS 'レベル算出する際に足りない分のデータを生成して、レベルマスタに追加するためのビュー'
;
--------------------------------------------------------
--  DDL for View CSGV_SCORE
--------------------------------------------------------

  CREATE OR REPLACE FORCE EDITIONABLE VIEW "CSG"."CSGV_SCORE" ("SYAIN", "YEAR", "MDL_CD", "WRK_CD", "BEGIN_SCORE", "NOW_SCORE") AS 
  SELECT 
    users.SYAIN
    , users.YEAR
    , m20.MDL_CD
    , m20.WRK_CD
    ,NVL(SUM(CASE WHEN INIT > 0 THEN 1 END), 0) AS BEGIN_SCORE
    ,NVL(SUM(CASE WHEN INIT > 0 OR RST > 0 THEN 1 END), 0) AS NOW_SCORE
FROM CSGM20 m20
CROSS JOIN CSG01 users
LEFT OUTER JOIN CSG02 data
ON data.SKL_CD = m20.SKL_CD
AND users.SYAIN = data.SYAIN
AND users.YEAR = data.YEAR

WHERE 
TO_DATE(m20.DYENABLE, 'YYYYMMDD') <= SYSDATE

GROUP BY 
    users.SYAIN, users.YEAR, m20.MDL_CD, m20.WRK_CD
;
