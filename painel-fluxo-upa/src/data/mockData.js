export const mockDadosFluxo = [
  {
    id: "adulto",
    nomeEspecialidade: "Médica",
    linhas: [
      { cor: "VERMELHO", aguardando: 0, horaTriagem: "-", espera: "-", numAguardando: "-", emAtendimento: 6, permanencia: "01d 20h 35m", numAtendimento: "29038653" },
      { cor: "AMARELO", aguardando: 2, horaTriagem: "09:56", espera: "0h 12m", numAguardando: "29053186", emAtendimento: 27, permanencia: "03d 16h 47m", numAtendimento: "29030857" },
      { cor: "VERDE", aguardando: 6, horaTriagem: "09:25", espera: "0h 43m", numAguardando: "29052543", emAtendimento: 20, permanencia: "02d 01h 33m", numAtendimento: "29034602" },
      { cor: "AZUL", aguardando: 7, horaTriagem: "09:03", espera: "1h 5m", numAguardando: "29052282", emAtendimento: 2, permanencia: "1h 34m", numAtendimento: "29052013" },
    ]
  },
  {
    id: "pediatria",
    nomeEspecialidade: "Pediátrica",
    linhas: [
      { cor: "VERMELHO", aguardando: 0, horaTriagem: "-", espera: "-", numAguardando: "-", emAtendimento: 0, permanencia: "-", numAtendimento: "-" },
      { cor: "AMARELO", aguardando: 1, horaTriagem: "09:57", espera: "0h 11m", numAguardando: "29053290", emAtendimento: 4, permanencia: "14h 2m", numAtendimento: "29050237" },
      { cor: "VERDE", aguardando: 4, horaTriagem: "09:14", espera: "0h 54m", numAguardando: "29052374", emAtendimento: 11, permanencia: "3h 20m", numAtendimento: "29050729" },
      { cor: "AZUL", aguardando: 8, horaTriagem: "08:33", espera: "1h 35m", numAguardando: "29051576", emAtendimento: 2, permanencia: "2h 11m", numAtendimento: "29050965" },
    ]
  },
  {
    id: "odontologia",
    nomeEspecialidade: "Odontologia",
    linhas: [
      { cor: "VERMELHO", aguardando: 0, horaTriagem: "-", espera: "-", numAguardando: "-", emAtendimento: 0, permanencia: "-", numAtendimento: "-" },
      { cor: "AMARELO", aguardando: 0, horaTriagem: "-", espera: "-", numAguardando: "-", emAtendimento: 0, permanencia: "-", numAtendimento: "-" },
      { cor: "VERDE", aguardando: 0, horaTriagem: "-", espera: "-", numAguardando: "-", emAtendimento: 0, permanencia: "-", numAtendimento: "-" },
      { cor: "AZUL", aguardando: 0, horaTriagem: "-", espera: "-", numAguardando: "-", emAtendimento: 0, permanencia: "-", numAtendimento: "-" },
    ]
  }
];

export const mockHistoricoHoras = [
  { hora: "08:00", entradas: 15, saidas: 5, tempoMedioSaida: 2.1 },
  { hora: "09:00", entradas: 28, saidas: 12, tempoMedioSaida: 2.3 },
  { hora: "10:00", entradas: 35, saidas: 18, tempoMedioSaida: 2.5 },
  { hora: "11:00", entradas: 42, saidas: 25, tempoMedioSaida: 3.0 },
  { hora: "12:00", entradas: 20, saidas: 30, tempoMedioSaida: 3.2 },
  { hora: "13:00", entradas: 25, saidas: 22, tempoMedioSaida: 2.8 },
  { hora: "14:00", entradas: 38, saidas: 28, tempoMedioSaida: 2.9 },
  { hora: "15:00", entradas: 45, saidas: 35, tempoMedioSaida: 3.5 },
  { hora: "16:00", entradas: 30, saidas: 40, tempoMedioSaida: 3.1 },
  { hora: "17:00", entradas: 22, saidas: 38, tempoMedioSaida: 2.6 }
];
