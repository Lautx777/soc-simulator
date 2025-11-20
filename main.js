const alerts = [
  {
    id: 1,
    title: "Fuerza bruta SSH detectada",
    severity: "Alta",
    date: "2025-02-14 02:41",
    logs: `Failed password for root from 45.188.124.99 port 55422 ssh2
Failed password for root from 45.188.124.99 port 55422 ssh2
Failed password for root from 45.188.124.99 port 55422 ssh2
Connection reset by authenticating user root`,
    analysis:
      "Se detectaron múltiples intentos fallidos de autenticación desde una IP extranjera. No hay motivos legítimos para un acceso root externo. Esto es un patrón típico de ataque de fuerza bruta automatizado.",
    actions: [
      "Bloquear la IP en firewall",
      "Revisar logs de autenticación de las últimas 24h",
      "Forzar cambio de contraseña del usuario afectado",
      "Implementar fail2ban o MFA"
    ]
  },

  {
    id: 2,
    title: "Posible Beaconing HTTP",
    severity: "Media",
    date: "2025-02-14 04:07",
    logs: `192.168.1.44 → conex a http://random-c2-server.xyz cada 10s
User-Agent: suspicious_client
Response size: 120 bytes`,
    analysis:
      "El host realiza conexiones periódicas constantes hacia un dominio desconocido. Esto se alinea con comportamiento de beaconing (C2).",
    actions: [
      "Aislar temporalmente el host",
      "Revisar procesos activos y conexiones establecidas",
      "Analizar persistencia (registry, servicios, tareas programadas)",
      "Bloquear dominio y revisar DNS logs"
    ]
  },

  {
    id: 3,
    title: "Correo sospechoso tipo Phishing",
    severity: "Baja",
    date: "2025-02-13 11:20",
    logs: `Subject: "Actualiza tu cuenta urgente"
From: admin@micros0ft-support.com
Link: http://login-verification-security.xyz`,
    analysis:
      "Correo con dominio typosquatting ('micros0ft'), urgencia en el asunto y link no corporativo. Patrón típico de phishing.",
    actions: [
      "Bloquear remitente",
      "Alerta al usuario",
      "Enviar copia al equipo de conciencia",
      "Analizar si hubo clics con los logs de proxy"
    ]
  }
];

// Render de tarjetas
const alertsContainer = document.getElementById("alerts-container");

alerts.forEach(alert => {
  const card = document.createElement("div");
  card.classList.add("alert-card");

  card.innerHTML = `
    <div class="alert-header">
      <h3>${alert.title}</h3>
      <span class="severity ${
        alert.severity === "Alta"
          ? "sev-high"
          : alert.severity === "Media"
          ? "sev-med"
          : "sev-low"
      }">${alert.severity}</span>
    </div>
    <p>${alert.date}</p>
  `;

  card.addEventListener("click", () => openAlert(alert));
  alertsContainer.appendChild(card);
});

// Modal
const modal = document.getElementById("analysis-modal");
const closeModal = document.getElementById("close-modal");

function openAlert(alert) {
  document.getElementById("alert-title").textContent = alert.title;
  document.getElementById("alert-date").textContent = alert.date;
  document.getElementById("alert-severity").textContent = alert.severity;
  document.getElementById("alert-logs").textContent = alert.logs;
  document.getElementById("alert-analysis").textContent = alert.analysis;

  const actionsList = document.getElementById("alert-actions");
  actionsList.innerHTML = "";
  alert.actions.forEach(action => {
    const li = document.createElement("li");
    li.textContent = action;
    actionsList.appendChild(li);
  });

  modal.classList.remove("hidden");
}

closeModal.addEventListener("click", () => {
  modal.classList.add("hidden");
});
