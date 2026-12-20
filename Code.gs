/**
 * Google Apps Script Backend for "Nossa viagem a Viena"
 * 
 * INSTRUÇÕES DE CONFIGURAÇÃO:
 * 1. Crie um novo projeto em script.google.com
 * 2. Cole este código
 * 3. Crie um arquivo JSON no Google Drive (ou use o checklist.json inicial)
 * 4. Substitua FILE_ID pelo ID do arquivo no Drive
 * 5. (Opcional) Defina uma SENHA_SIMPLES para proteção básica
 * 6. Deploy > New deployment > Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 7. Copie a URL do Web App e cole em app.js (const API_URL)
 */

// ============== CONFIGURAÇÃO ==============
// ID do arquivo JSON no Google Drive (ex: 1a2b3c4d5e6f...)
const FILE_ID = 'SUBSTITUA_PELO_ID_DO_ARQUIVO_JSON_NO_DRIVE';

// Senha simples opcional (deixe vazio '' para desativar)
// Se definida, o frontend deve enviar o header ou parâmetro "password"
const SENHA_SIMPLES = ''; // Ex: 'viena2026'

// ==========================================

function doGet(e) {
  return handleRequest(e, 'GET');
}

function doPost(e) {
  return handleRequest(e, 'POST');
}

function handleRequest(e, method) {
  try {
    // CORS headers
    const output = ContentService.createTextOutput();
    output.setMimeType(ContentService.MimeType.JSON);

    // Verificação de senha simples (se configurada)
    if (SENHA_SIMPLES) {
      const provided = (e.parameter && e.parameter.password) || 
                       (e.postData && JSON.parse(e.postData.contents || '{}').password) || '';
      if (provided !== SENHA_SIMPLES) {
        output.setContent(JSON.stringify({
          success: false,
          error: 'Acesso não autorizado. Senha incorreta.'
        }));
        return output;
      }
    }

    if (method === 'GET') {
      // Retorna o estado atual do checklist
      const data = readJsonFile();
      output.setContent(JSON.stringify({
        success: true,
        data: data,
        timestamp: new Date().toISOString()
      }));
      return output;
    }

    if (method === 'POST') {
      // Atualiza o checklist
      const body = JSON.parse(e.postData.contents || '{}');
      
      if (!body.tasks || !Array.isArray(body.tasks)) {
        output.setContent(JSON.stringify({
          success: false,
          error: 'Payload inválido. Esperado: { tasks: [...] }'
        }));
        return output;
      }

      // Proteção simples contra sobrescrita: verifica lastUpdated se enviado
      const current = readJsonFile();
      if (body.lastUpdated && current.lastUpdated) {
        const clientTime = new Date(body.lastUpdated).getTime();
        const serverTime = new Date(current.lastUpdated).getTime();
        // Se o cliente está enviando dados muito antigos (mais de 30s de diferença e servidor mais novo)
        // ainda assim aceitamos porque a lógica de merge é feita no cliente
      }

      const newData = {
        lastUpdated: new Date().toISOString(),
        updatedBy: body.updatedBy || 'unknown',
        tasks: body.tasks
      };

      writeJsonFile(newData);

      output.setContent(JSON.stringify({
        success: true,
        data: newData,
        timestamp: new Date().toISOString()
      }));
      return output;
    }

    output.setContent(JSON.stringify({ success: false, error: 'Método não suportado' }));
    return output;

  } catch (err) {
    const output = ContentService.createTextOutput();
    output.setMimeType(ContentService.MimeType.JSON);
    output.setContent(JSON.stringify({
      success: false,
      error: err.toString()
    }));
    return output;
  }
}

function readJsonFile() {
  const file = DriveApp.getFileById(FILE_ID);
  const content = file.getBlob().getDataAsString();
  return JSON.parse(content);
}

function writeJsonFile(data) {
  const file = DriveApp.getFileById(FILE_ID);
  file.setContent(JSON.stringify(data, null, 2));
}

/**
 * Função auxiliar para criar o arquivo inicial no Drive (execute uma vez)
 * 1. Cole o conteúdo do checklist.json inicial
 * 2. Execute esta função no editor do Apps Script
 * 3. Copie o ID do arquivo gerado e coloque em FILE_ID
 */
function createInitialFile() {
  const initialData = {
    "lastUpdated": new Date().toISOString(),
    "updatedBy": "system",
    "tasks": [
      {
        "id": "task-001",
        "text": "Reservar o estacionamento Arena Park no aeroporto de Alicante-Elche (entrada 22/12, saída 27/12)",
        "done": false,
        "category": "Antes da viagem"
      },
      {
        "id": "task-002",
        "text": "Comprar o passe semanal de Viena para os dois adultos",
        "done": false,
        "category": "Antes da viagem"
      },
      {
        "id": "task-003",
        "text": "Comprar Bratislava-Ticket da ÖBB para os dois adultos",
        "done": false,
        "category": "Antes da viagem"
      },
      {
        "id": "task-004",
        "text": "Confirmar as condições de gratuidade da criança de 4 anos (transporte e atrações)",
        "done": false,
        "category": "Antes da viagem"
      },
      {
        "id": "task-005",
        "text": "Verificar se é necessário imprimir ou retirar o Bratislava-Ticket",
        "done": false,
        "category": "Antes da viagem"
      },
      {
        "id": "task-006",
        "text": "Conferir horários de ida e volta para Bratislava (trem REX/Os)",
        "done": false,
        "category": "Antes da viagem"
      },
      {
        "id": "task-007",
        "text": "Conferir os horários do ônibus VAB5 para o aeroporto (madrugada 27/12)",
        "done": false,
        "category": "Antes da viagem"
      },
      {
        "id": "task-008",
        "text": "Verificar preço de Uber e Bolt para a madrugada de retorno",
        "done": false,
        "category": "Antes da viagem"
      },
      {
        "id": "task-009",
        "text": "Separar documentos e cartões de embarque",
        "done": false,
        "category": "Antes da viagem"
      },
      {
        "id": "task-010",
        "text": "Conferir previsão do tempo para Viena e Bratislava",
        "done": false,
        "category": "Antes da viagem"
      },
      {
        "id": "task-011",
        "text": "Separar roupas de inverno (casacos, luvas, gorros, calçado impermeável)",
        "done": false,
        "category": "Antes da viagem"
      },
      {
        "id": "task-012",
        "text": "Planejar alimentação e restaurantes para 24 e 25/12 (véspera e Natal)",
        "done": false,
        "category": "Antes da viagem"
      }
    ]
  };

  const file = DriveApp.createFile('checklist-viena.json', JSON.stringify(initialData, null, 2), MimeType.PLAIN_TEXT);
  Logger.log('Arquivo criado! ID: ' + file.getId());
  Logger.log('Cole este ID em FILE_ID no código.');
  return file.getId();
}
