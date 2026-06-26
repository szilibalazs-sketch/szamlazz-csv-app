# Számlázz.hu CSV készítő

Statikus Vercel app Számlázz.hu tömeges számla CSV generálásához, PDF/fotó számlaolvasással.

## Mit csinál?

- PDF számlából először beágyazott szöveget próbál olvasni.
- Fotó vagy szkennelt PDF esetén böngészős OCR-t használ.
- Szerkeszthető vevőadatok, dátumok és fizetési mód.
- Szerkeszthető, törölhető és bővíthető tétellista.
- Áfa szerinti nettó, áfa és bruttó számítás.
- Számlázz.hu mintafájl szerinti 32 oszlopos pontosvesszős CSV.
- Windows-1250 / CP1250 kódolású letöltés magyar ékezetekhez.

## Fontos működési megjegyzés

Az OCR és PDF olvasás a böngészőben történik. A számlafájlt az app nem küldi saját szerverre, de a PDF.js és Tesseract.js könyvtárak CDN-ről töltődnek be. Ha teljesen zárt, külső CDN nélküli belső környezet kell, ezeket a könyvtárakat érdemes lokálisan vendorelni a projektbe.

Az automatikus felismerés nem könyvelési garancia. A kinyert adatokat letöltés előtt mindig ellenőrizni kell a szerkeszthető táblában.

## Vercel telepítés GitHubbal

1. Hozz létre egy új GitHub repositoryt.
2. Másold ebbe a mappába az app fájljait.
3. Commit és push.
4. Vercel dashboard: Add New Project.
5. Importáld a GitHub repositoryt.
6. Framework Preset: Other.
7. Build Command: üresen hagyható.
8. Output Directory: `.`.
9. Deploy.

Zárt céges eléréshez a Vercel projektben: Settings -> Deployment Protection. Ha csak meghívott Vercel felhasználók férhetnek hozzá, használd a Vercel Authentication opciót. Production domain teljes védelméhez Vercel Pro/Enterprise funkcióra lehet szükség.

## Vercel telepítés CLI-ből

```powershell
npm i -g vercel
cd C:\Users\bazss\Documents\Codex\2026-06-26\https-tudastar-szamlazz-hu-gyik-excel\outputs\szamlazz-csv-vercel-app
vercel
vercel --prod
```

## Zárt céges elérés

Vercelen a legbiztonságosabb opció a Deployment Protection bekapcsolása a projekt Settings felületén.
Használható Vercel belépéshez kötött védelem, jelszavas védelem, vagy csak céges domainhez tartozó felhasználók engedése, a csomagodtól függően.
