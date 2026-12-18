SMART GARDEN - FIREBASE HOSTING

Folder ini sudah disiapkan untuk Firebase Hosting.
Project Firebase default: smart-garden-dce4c

STRUKTUR:
- public/index.html
- public/style.css
- public/script.js
- firebase.json
- .firebaserc
- .gitignore

CARA DEPLOY:
1. Ekstrak ZIP.
2. Buka folder SmartGarden_Firebase_Hosting di VS Code.
3. Buka terminal pada folder utama (folder yang berisi firebase.json).
4. Pastikan Node.js terpasang:
   node -v
   npm -v
5. Instal Firebase CLI:
   npm install -g firebase-tools
6. Login:
   firebase login
7. Inisialisasi tidak perlu diulang karena firebase.json dan .firebaserc sudah disediakan.
8. Deploy:
   firebase deploy --only hosting

Jika Firebase meminta akses/login, gunakan akun Google yang memiliki akses ke project smart-garden-dce4c.

PENTING:
- File script.js telah berisi konfigurasi Firebase Web App yang diberikan.
- Pastikan nama path data Realtime Database adalah smartgarden/latest.
- Field data yang dibaca dashboard: soilPercent, temperature, airHumidity, pumpState.
- pumpState harus berupa boolean true/false.
- Hosting membuat website tersedia online, tetapi ESP32 tetap harus mengirim data ke Realtime Database.
- Atur Firebase Realtime Database Security Rules dengan autentikasi dan hak akses yang sesuai sebelum penggunaan publik.
- Jangan membagikan kredensial akun atau token Firebase CLI.
