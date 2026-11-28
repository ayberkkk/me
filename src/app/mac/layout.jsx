// /mac, ana sayfanın interaktif "masaüstü" versiyonu: aramada ana sayfayla yarışmasın
export const metadata = {
  title: "Ayberk Tığlı - macOS Desktop",
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default function MacLayout({ children }) {
  return children;
}
