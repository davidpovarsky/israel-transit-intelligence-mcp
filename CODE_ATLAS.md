# Israel Transit Intelligence · שרתי MCP

[תיקיות מימוש](.github/code-atlas/MODULES.md) · [עץ מלא](.github/code-atlas/TREE.txt) · [מפתח נתיבים](.github/code-atlas/paths.tsv) · [הצהרות נבחרות](.github/code-atlas/symbols.tsv)

**בחירת גרסה** · המדריך להלן מתייחס לענף ברירת המחדל `main`. לפני עריכה השוו את ענף העבודה ואת מזהה הגרסה. המפה מתעדת את מבנה הפרויקט ואינה מעניקה הרשאות כתיבה.

**davidpovarsky/israel-transit-intelligence-mcp** · [עץ הגרסה](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/tree/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/) · 15 נתיבים

`main` · `9ec7abd87c4eb7f2afdfd525c0c71893ff72b719`

מקור ההשוואה — אין מקור השוואה במרשם. בדקו היסטוריית Git, קוד מיובא ותלויות לפני עריכה.

## משימה לדוגמה · שינוי תוצאת OpenBus

| תפקיד | מקום בעץ | דוגמה או הצהרה | השוואת הדוגמה |
|---|---|---|---|
| הפעלה | [`bin/israel-transit-mcp.mjs`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/bin/israel-transit-mcp.mjs) | ↩  | אין מקור להשוואה |
| מטפל הספק | [`server/openbus-server.mjs`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/server/openbus-server.mjs) | ↩ [checkDate](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/server/openbus-server.mjs#L33) | אין מקור להשוואה |
| בדיקת חוזה | [`test/openbus-server.test.mjs`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/test/openbus-server.test.mjs) | ↩  | אין מקור להשוואה |

הוסיפו תרחיש תגובה ריקה ובדקו שהלקוח יכול להמשיך לקרוא את התוצאה. עדכנו את השרת המתאים למקור.

## איפה משלבים שינוי

| תפקיד | מקום בעץ | דוגמה או הצהרה | השוואת הדוגמה |
|---|---|---|---|
| שרת מידע חי | [`server/live-server.mjs`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/server/live-server.mjs) | ↩ [toolSuccess](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/server/live-server.mjs#L54) | אין מקור להשוואה |
| שרת BusNearby | [`server/busnearby-server.mjs`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/server/busnearby-server.mjs) | ↩ [validatePlace](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/server/busnearby-server.mjs#L80) | אין מקור להשוואה |
| בדיקת אריזה | [`test/package.test.mjs`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/test/package.test.mjs) | ↩  | אין מקור להשוואה |
| בדיקה בסיסית | [`scripts/source-smoke.mjs`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/scripts/source-smoke.mjs) | ↩  | אין מקור להשוואה |

הטבלה מתארת סדר בדיקה מומלץ. הדוגמאות בתיקיות הן נקודות עיון. התאימו את השינוי למחלקה או לממשק הקיימים לאחר בדיקת הקריאות והבעלות.

## לפני כתיבה ובדיקות

1. בדקו את הענף ואת השינויים המקומיים. קראו את הוראות המאגר והוראות התיקיות החלות על הקובץ. 
2. השוו את שורות היעד למקור ולהיסטוריה. שמרו את קוד המקור ואת החוזים הקיימים. הרחבה מקומית שייכת לשכבת הפורק. נתיב חדש או שונה אינו הוכחת בעלות.
3. ודאו שהקובץ נכלל ביעד, בחבילה או ברישום הנכון. [`package.json`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/package.json)
4. התחילו בבדיקה הקרובה לפעולה, שחזרו את המקרה המקורי והוסיפו מקרה גבול. [`test/openbus-server.test.mjs`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/test/openbus-server.test.mjs) · [`test/package.test.mjs`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/test/package.test.mjs) · [`test/live-server.test.mjs`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/test/live-server.test.mjs) · [`test/busnearby-server.test.mjs`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/test/busnearby-server.test.mjs) · [`test/quality-fallback.test.mjs`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/test/quality-fallback.test.mjs)
5. ודאו שההפרש כולל רק את השינוי שלכם. תעדו גרסה, קבצים ובדיקות בפועל.

```sh
git status --short --branch
git rev-parse HEAD
git log -5 --oneline -- "bin/israel-transit-mcp.mjs"
git diff --check
```

## עץ ברמה העליונה

```text
  .github/  (2)
  bin/  (1)
  package.json
  scripts/  (1)
  server/  (3)
  test/  (5)
```

## אינדקס לפי שמות ונתיבים

| סוג משוער | כמות | דוגמאות |
|---|---:|---|
| בנייה וכלים | 4 | [`scripts/source-smoke.mjs`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/scripts/source-smoke.mjs) · [`package.json`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/package.json) |
| מימוש נוסף | 1 | [`bin/israel-transit-mcp.mjs`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/bin/israel-transit-mcp.mjs) |
| שירותים וגישור | 3 | [`server/live-server.mjs`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/server/live-server.mjs) · [`server/openbus-server.mjs`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/server/openbus-server.mjs) |
| בדיקות | 5 | [`test/package.test.mjs`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/test/package.test.mjs) · [`test/openbus-server.test.mjs`](https://github.com/davidpovarsky/israel-transit-intelligence-mcp/blob/9ec7abd87c4eb7f2afdfd525c0c71893ff72b719/test/openbus-server.test.mjs) |

העץ משקף את גרסת המקור שלפני הוספת המדריך. הסיווג האוטומטי הוא כלי איתור. סימוני ההצהרות נלקחו מסריקה טקסטואלית של קובצי מפתח לפי מזהה Git. היקף הבדיקות במדריך הוא המלצה בלבד.
