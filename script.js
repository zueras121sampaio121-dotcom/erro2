document.addEventListener("DOMContentLoaded", () => {
  // Elementos de navegação entre abas (Login vs Registro)
  const tabButtons = document.querySelectorAll(".tab-btn");
  const loginForm = document.getElementById("login-form");
  const registerPanel = document.getElementById("register-panel");

  // Elementos de seleção de perfil no Registro (Paciente vs Médico)
  const roleButtons = document.querySelectorAll(".role-btn");
  const registerPacienteForm = document.getElementById("register-paciente-form");
  const registerMedicoForm = document.getElementById("register-medico-form");

  // Elementos de Painéis (Dashboards distintos)
  const authWrapper = document.getElementById("auth-wrapper");
  const dashboardPaciente = document.getElementById("dashboard-paciente");
  const dashboardMedico = document.getElementById("dashboard-medico");
  const btnLogout = document.getElementById("btn-logout");

  // Alternar entre Login e Registro
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const target = btn.dataset.tab;
      if (target === "login") {
        loginForm.classList.add("active");
        registerPanel.classList.remove("active");
      } else {
        registerPanel.classList.add("active");
        loginForm.classList.remove("active");
      }
    });
  });

  // Alternar formulário de Registro conforme o perfil (Paciente vs Médico Formado)
  roleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      roleButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedRole = btn.dataset.registerRole;
      if (selectedRole === "paciente") {
        registerPacienteForm.classList.add("active");
        registerMedicoForm.classList.remove("active");
      } else {
        registerMedicoForm.classList.add("active");
        registerPacienteForm.classList.remove("active");
      }
    });
  });

  // Função central para abrir a interface exclusiva de cada perfil
  function openUserInterface(userData) {
    authWrapper.classList.add("hidden");
    btnLogout.classList.remove("hidden");

    if (userData.role === "paciente") {
      dashboardMedico.classList.add("hidden");
      dashboardPaciente.classList.remove("hidden");
      document.getElementById("patient-welcome").textContent =
        `Olá, ${userData.nome} (${userData.raca || "Perfil Paciente"})`;
    } else {
      dashboardPaciente.classList.add("hidden");
      dashboardMedico.classList.remove("hidden");
      document.getElementById("doctor-welcome").textContent =
        `Bem-vindo(a), ${userData.nome}`;
      document.getElementById("doctor-meta").textContent =
        `${userData.crm || "CRM Ativo"} • Especialidade: ${userData.especialidade || "Clínica Médica"}`;
    }

    document.getElementById("acesso").scrollIntoView({ behavior: "smooth" });
  }

  // Logout / Troca de Perfil
  function resetToAuth() {
    dashboardPaciente.classList.add("hidden");
    dashboardMedico.classList.add("hidden");
    btnLogout.classList.add("hidden");
    authWrapper.classList.remove("hidden");
  }

  btnLogout.addEventListener("click", resetToAuth);
  document.querySelectorAll(".switch-profile-btn").forEach((btn) => {
    btn.addEventListener("click", resetToAuth);
  });

  // Envio do Login
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const role = document.getElementById("login-role").value;
    const email = document.getElementById("login-email").value.trim();
    const displayName = email.split("@")[0];

    if (role === "paciente") {
      openUserInterface({
        role: "paciente",
        nome: displayName,
        raca: "Autodeclaração registrada"
      });
    } else {
      openUserInterface({
        role: "medico",
        nome: `Dr(a). ${displayName}`,
        crm: "CRM Verificado",
        especialidade: "Avaliação Clínica"
      });
    }
  });

  // Envio do Registro de Paciente
  registerPacienteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = document.getElementById("pac-nome").value.trim();
    const raca = document.getElementById("pac-raca").value;

    openUserInterface({
      role: "paciente",
      nome,
      raca: `Autodeclaração: ${raca}`
    });
  });

  // Envio do Registro de Médico Formado
  registerMedicoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = document.getElementById("med-nome").value.trim();
    const crm = document.getElementById("med-crm").value.trim();
    const especialidade = document.getElementById("med-especialidade").value;

    openUserInterface({
      role: "medico",
      nome,
      crm,
      especialidade
    });
  });

  // Botões de demonstração rápida
  document.getElementById("demo-paciente").addEventListener("click", () => {
    openUserInterface({
      role: "paciente",
      nome: "Mariana Oliveira",
      raca: "Autodeclaração: Preta"
    });
  });

  document.getElementById("demo-medico").addEventListener("click", () => {
    openUserInterface({
      role: "medico",
      nome: "Dr. Rafael Mendes",
      crm: "CRM-MA 8842",
      especialidade: "Dermatologia"
    });
  });

  // Interação na Interface do Paciente: envio de sintomas para revisão humana
  const symptomForm = document.getElementById("symptom-form");
  const symptomFeedback = document.getElementById("symptom-feedback");

  symptomForm.addEventListener("submit", (e) => {
    e.preventDefault();
    symptomFeedback.textContent =
      "Relato registrado com sucesso! Um médico credenciado fará a revisão humana do seu caso.";
    symptomFeedback.classList.remove("hidden");
    symptomForm.reset();
  });

  // Interação na Interface do Médico: assumir caso da fila
  document.querySelectorAll(".validate-case-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.textContent = "Caso Assumido ✓";
      btn.disabled = true;
    });
  });
});
