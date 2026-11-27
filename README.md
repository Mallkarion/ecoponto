# EcoPonto

Aplicação web móvel para registrar, editar e consultar pontos de descarte de lixo eletrônico e materiais recicláveis, com suporte a geolocalização e funcionamento offline.

- **Instituição:** Afya Centro Universitário — Ji-Paraná/RO
- **Disciplina:** Introdução ao Desenvolvimento para Dispositivos Móveis
- **Professor:** Romário Vitorino Ferreira

## Integrantes e Responsabilidades

| Integrante | GitHub | Responsabilidades |
|---|---|---|
| Chrystian Manuel Fernández León | [@Mallkarion](https://github.com/Mallkarion) | Arquitetura modular JS, integração de APIs (Geolocation, Web Share, Service Worker/Cache), persistência e testes |
| Guilherme Pereira Godinho | — | Interface responsiva (HTML/CSS), acessibilidade, validação de formulários, dados iniciais (`dados.json`) e documentação |

## Problema e Objetivo

**Problema:** Muitas pessoas não sabem onde descartar pilhas, baterias, celulares antigos e outros resíduos eletrônicos em Ji-Paraná/RO, resultando no descarte irregular no lixo comum e contaminação ambiental.

**Objetivo:** Permitir que moradores e estudantes registrem, editem e consultem pontos de descarte diretamente pelo navegador do celular, utilizando geolocalização (com fallback manual), compartilhamento rápido e funcionamento offline.

## Funcionalidades

- **Navegação sincronizada:** Quatro telas (`Início`, `Registrar`, `Pontos` e `Sobre`) sincronizadas via hash na URL e destaque no menu inferior.
- **CRUD completo:** Cadastro, listagem com filtro por categoria, edição de registros existentes e exclusão com confirmação obrigatória.
- **Validação de formulário:** Higienização de espaços (`trim`), validação de campos obrigatórios e coordenadas, com mensagens de erro por campo e preservação dos dados em caso de falha.
- **Carregamento assíncrono (`fetch`):** Carga inicial de categorias e pontos de exemplo a partir de `data/dados.json`, com tratamento de estados de carregamento, sucesso e erro.
- **Recursos do dispositivo:** Captura de coordenadas via **Geolocation API** (com entrada manual alternativa caso a permissão seja negada), **Web Share API** com fallback para **Clipboard API** e monitoramento de rede (`navigator.onLine`).
- **Funcionamento Offline:** **Service Worker** com **Cache API** e versionamento de cache (`ecoponto-v1.0.0`), mantendo a aplicação funcional sem internet após o primeiro acesso.

## Tecnologias Utilizadas

- HTML5 Semântico
- CSS3 (Mobile-First, Flexbox e CSS Grid)
- JavaScript ES6+ (ES Modules)
- Web APIs: Geolocation API, Web Share API, Clipboard API, Web Storage (`localStorage`), Fetch API, Service Worker API e Cache API.

## Estrutura de Pastas

```text
ecoponto/
├── css/
│   └── style.css
├── data/
│   └── dados.json
├── docs/
│   └── evidencias/
├── js/
│   ├── app.js
│   ├── armazenamento.js
│   ├── estado.js
│   ├── interface.js
│   ├── navegacao.js
│   └── validacao.js
├── index.html
├── service-worker.js
└── README.md
```

## Instruções de Execução

1. Clone ou baixe este repositório:
   ```bash
   git clone https://github.com/Mallkarion/ecoponto.git
   ```
2. Abra a pasta do projeto no **Visual Studio Code**.
3. Inicie um servidor HTTP local (necessário para o funcionamento de **ES Modules**, **`fetch`** e **Service Worker**), por exemplo utilizando a extensão **Live Server** ou via terminal:
   ```bash
   npx serve .
   ```
4. Acesse no navegador (testado no **Google Chrome** e **Microsoft Edge**, incluindo o modo responsivo mobile do DevTools).
5. Realize o primeiro carregamento online para que o Service Worker armazene os arquivos essenciais em cache.

## Roteiro de Testes

1. **Carregamento inicial (`fetch`):** Abrir a aplicação online e verificar se as categorias e os dois pontos de exemplo são carregados.
2. **Validação de erro:** Tentar salvar o formulário vazio ou com coordenadas inválidas e confirmar a exibição das mensagens de erro sem perda dos dados digitados.
3. **Cadastro com GPS / Fallback:** Clicar em *Usar minha localização atual* (ou digitar latitude/longitude manualmente) e salvar um novo ponto.
4. **Persistência (`localStorage`):** Recarregar a página (`F5`) e verificar se o ponto cadastrado permanece na listagem.
5. **Edição e Exclusão:** Editar o nome de um ponto e testar a exclusão verificando o diálogo de confirmação.
6. **Compartilhamento e Mapa:** Abrir a localização no OpenStreetMap e testar o compartilhamento/cópia do link.
7. **Modo Offline:** No DevTools (`Application > Service Workers`), marcar a opção **Offline**, recarregar a página, confirmar a mudança do indicador para `Offline` e testar a consulta e cadastro local.

## Limitações Conhecidas

- Os dados são armazenados exclusivamente no `localStorage` do navegador do usuário, não havendo sincronização automática entre dispositivos diferentes.
- A visualização externa do mapa depende de conexão com a internet para carregar os blocos do OpenStreetMap.

## Cuidados Éticos e Legais

- A geolocalização é solicitada somente mediante ação explícita do usuário e consentimento do navegador (LGPD — Lei nº 13.709/2018).
- Aplicação de finalidade exclusivamente acadêmica; utiliza apenas pontos públicos/fictícios e não coleta dados pessoais, senhas ou tokens.
- Mapas externos abertos via OpenStreetMap com devida atribuição.

## Links da Entrega

- **Repositório Público:** https://github.com/Mallkarion/ecoponto
- **Relatório Técnico (PDF):** Disponível na pasta `docs/` do repositório.
- **Vídeo de Apresentação:** [Inserir link do vídeo antes da postagem final]
