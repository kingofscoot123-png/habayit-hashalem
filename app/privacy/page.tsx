import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { content } from "@/content";

export const metadata: Metadata = {
  title: "מדיניות פרטיות · הקשבה לנפש",
  description: "איך הקשבה לנפש ומיכאל מרום מתייחסים לפרטיות באתר ובקליניקה.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title={content.legal.privacy} updated="3 באוקטובר 2026">
      <p>
        מדיניות זו חלה על האתר של «הקשבה לנפש» ועל יצירת קשר עם מיכאל מרום, קליניקה לטיפול רגשי
        לילדים, נוער ומבוגרים בראש העין. היא כתובה בעברית פשוטה, בלי להבטיח דברים שהאתר לא עושה בפועל.
      </p>
      <h2 className="pt-2 text-xl font-bold text-ink">מה נאסף באתר</h2>
      <p>
        באתר אין טופס הרשמה ואין יצירת חשבון. אם פניתם בטלפון או בוואטסאפ, פרטי השיחה נשארים אצל
        הקליניקה לצורך מענה ותיאום, ולא מועלים לאתר.
      </p>
      <h2 className="pt-2 text-xl font-bold text-ink">קוקיז</h2>
      <p>
        האתר שומר קוקיז הכרחיים כדי לזכור שקראתם את הודעת הקוקיז. אין כאן רשימת דיוור או פרסום
        צד שלישי מהאתר עצמו. פירוט נוסף בעמוד הודעת הקוקיז.
      </p>
      <h2 className="pt-2 text-xl font-bold text-ink">דיסקרטיות טיפולית</h2>
      <p>
        תוכן מפגש, שמות מטופלים ופרטים רפואיים או רגשיים לא מתפרסמים באתר. מה שנאמר בחדר נשאר
        בחדר, בכפוף לחובות הדין כשיש חובת דיווח.
      </p>
      <h2 className="pt-2 text-xl font-bold text-ink">יצירת קשר</h2>
      <p>
        לשאלות על פרטיות: {content.person}, {content.phoneDisplay}, או{" "}
        <a className="text-accent underline underline-offset-4" href={content.whatsappHref}>
          וואטסאפ
        </a>
        . הקליניקה ברחוב סמדר 13, ראש העין.
      </p>
    </LegalPage>
  );
}
