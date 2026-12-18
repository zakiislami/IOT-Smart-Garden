import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js";

// Ganti seluruh nilai berikut dengan konfigurasi dari Firebase Console.
const firebaseConfig = {
  apiKey: "AIzaSyA-t2SFLlpeAce5iQIOiZ2XRi0wpn-hRoU",
  authDomain: "smart-garden-dce4c.firebaseapp.com",
  databaseURL: "https://smart-garden-dce4c-default-rtdb.firebaseio.com",
  projectId: "smart-garden-dce4c",
  storageBucket: "smart-garden-dce4c.firebasestorage.app",
  messagingSenderId: "842443597215",
  appId: "1:842443597215:web:e13b20d42415d156b509aa",
  measurementId: "G-71795LF3L3"
};

const errorMessage = document.getElementById("errorMessage");
const setText = (id, value) => document.getElementById(id).textContent = value;

const configReady = Object.values(firebaseConfig).every(
  value => value && !value.startsWith("ISI_") && !value.startsWith("NAMA-")
);

if (!configReady) {
  errorMessage.textContent = "Konfigurasi Firebase belum diisi. Buka script.js dan masukkan konfigurasi dari Firebase Console.";
  setText("connectionText", "Belum dikonfigurasi");
  setText("firebaseStatus", "Belum dikonfigurasi");
  document.getElementById("connectionDot").style.background = "#f59e0b";
} else {
  try {
    const app = initializeApp(firebaseConfig);
    const db = getDatabase(app);
    const sensorRef = ref(db, "smartgarden/latest");
    const connectionRef = ref(db, ".info/connected");

    const chart = new Chart(document.getElementById("soilChart"), {
      type: "line",
      data: {
        labels: [],
        datasets: [{
          label: "Kelembapan Tanah (%)",
          data: [],
          borderColor: "#219653",
          backgroundColor: "rgba(33,150,83,0.12)",
          fill: true,
          tension: 0.4,
          borderWidth: 3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        scales: {
          y: { min: 0, max: 100, title: { display: true, text: "Persentase (%)" } }
        }
      }
    });

    onValue(connectionRef, snapshot => {
      const connected = snapshot.val() === true;
      document.getElementById("connectionDot").style.background = connected ? "#22c55e" : "#ef4444";
      setText("connectionText", connected ? "Firebase Terhubung" : "Tidak Terhubung");
      setText("firebaseStatus", connected ? "Online" : "Offline");
    }, error => {
      errorMessage.textContent = "Gagal membaca status koneksi: " + error.message;
    });

    onValue(sensorRef, snapshot => {
      const data = snapshot.val();
      if (!data) {
        errorMessage.textContent = "Belum ada data pada smartgarden/latest. Pastikan ESP32 sudah mengirim data.";
        return;
      }

      const soil = Number(data.soilPercent);
      const temp = Number(data.temperature);
      const humidity = Number(data.airHumidity);
      const pump = data.pumpState === true || data.pumpState === 1;

      if (![soil, temp, humidity].every(Number.isFinite)) {
        errorMessage.textContent = "Format data sensor tidak valid. Periksa nama field dan nilainya di Firebase.";
        return;
      }

      errorMessage.textContent = "";
      setText("soil", soil + "%");
      setText("temperature", temp.toFixed(1) + "°C");
      setText("humidity", humidity.toFixed(0) + "%");
      setText("pump", pump ? "ON" : "OFF");

      let soilStatus = "Normal";
      if (soil <= 35) soilStatus = "Tanah Kering";
      else if (soil >= 60) soilStatus = "Tanah Basah";

      setText("soilStatus", soilStatus);
      setText("soilCondition", soilStatus);
      setText("pumpStatus", pump ? "Pompa sedang menyala" : "Pompa sedang mati");
      setText("pumpCondition", pump ? "MENYALA" : "MATI");
      setText("lastUpdate", new Date().toLocaleTimeString("id-ID"));

      chart.data.labels.push(new Date().toLocaleTimeString("id-ID"));
      chart.data.datasets[0].data.push(soil);
      if (chart.data.labels.length > 20) {
        chart.data.labels.shift();
        chart.data.datasets[0].data.shift();
      }
      chart.update();
    }, error => {
      errorMessage.textContent = "Gagal membaca data sensor: " + error.message;
    });
  } catch (error) {
    errorMessage.textContent = "Inisialisasi Firebase gagal: " + error.message;
  }
}
