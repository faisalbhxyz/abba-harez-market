import { SITE } from "@/lib/contact";

export default function notFound() {
  return (
    <html lang="ar" dir="rtl">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#071a18",
          color: "#e8f3f0",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <div>
          <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>404</h1>
          <p style={{ opacity: 0.75, marginBottom: "1.5rem" }}>
            الصفحة غير موجودة / Page not found
          </p>
          <a
            href="/ar"
            style={{
              color: "#e2c97a",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            {SITE.nameAr} — العودة للرئيسية
          </a>
        </div>
      </body>
    </html>
  );
}
