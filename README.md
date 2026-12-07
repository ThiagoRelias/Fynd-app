# Fynd App

Aplicativo do **Fynd**, plataforma de achados e perdidos do campus. Os usuários consultam os objetos encontrados e solicitam a retirada. O administrador faz login para gerenciar os objetos (cadastrar, listar, alterar status e excluir).

 **Versão online:** https://fynd-app.surge.sh

## Funcionalidades

**Visitante (sem login)**
- Home com busca por nome ou local
- Filtro por categoria
- Cards de estatísticas (cadastrados, devolvidos, tempo médio), atualizados automaticamente a cada 5 minutos com TanStack Query
- Lista de objetos encontrados recentemente, em grade de 2 colunas
- Ao tocar em um card, abre um pop-up com todas as informações do objeto e o formulário "Solicitar como possível dono"

**Administrador (login)**
- Painel de objetos cadastrados com contadores
- Cadastro de objeto em modal, com validação dos campos obrigatórios e criação de novas categorias
- Alterar status (Aguardando dono / Devolvido)
- Exclusão com confirmação
- Busca e filtro por status

## Tecnologias

- [Expo](https://expo.dev) + React Native
- TypeScript
- Expo Router (rotas por arquivo)
- TanStack Query (`@tanstack/react-query`)
- Fonte Inter (`@expo-google-fonts/inter`)
- Backend consumido via API REST

## Estrutura de pastas

fynd-app/
├── assets/
│   └── images/           # logo e ícones
└── src/
    ├── app/              # telas (cada arquivo vira uma rota)
    │   ├── _layout.tsx   # providers (Query, Auth) e fontes
    │   ├── index.tsx     # Home (visitante)
    │   ├── login.tsx     # Login do administrador
    │   └── painel.tsx    # Painel admin (protegido)
    ├── components/
    │   ├── FormObjeto.tsx      # modal de cadastro
    │   └── DetalheObjeto.tsx   # pop-up de detalhes + solicitação
    ├── context/
    │   └── AuthContext.tsx     # autenticação do admin
    ├── service/
    │   └── api.ts              # chamadas à API
    └── types/
        └── produtos.ts         # tipos TypeScript

 Somente a pasta `app/` vira rota. Componentes, serviços e tipos ficam fora dela.

## Como rodar

### Requisitos
- Node.js 18+
- Expo Go no celular (opcional)

### Passos

git clone https://github.com/ThiagoRelias/Fynd-app.git
cd Fynd-app
npm install
npx expo start


- Pressione `w` para abrir no navegador, ou leia o QR code com o Expo Go.
- Se algo estranho aparecer depois de mudar arquivos, rode `npx expo start -c` (limpa o cache).

## Configuração da API

A URL da API fica em `src/service/api.ts`:

const APi_URL = "https://fynd-back-end.onrender.com";

### Rotas consumidas

| Método | Rota | Uso |
|---|---|---|
| GET | `/api/produtos` | Listar objetos |
| POST | `/api/produtos` | Cadastrar objeto |
| PUT | `/api/produtos/:id` | Atualizar / alterar status |
| DELETE | `/api/produtos/:id` | Excluir objeto |
| GET | `/api/stats` | Estatísticas da Home |

## Login de administrador (demonstração)

| Campo | Valor |
|---|---|
| E-mail | `admin@fynd.com` |
| Senha | `admin123` |

   O usuario e a senha estão chumbados no código

## Publicação (Surge)

O projeto web foi publicado no [Surge](https://surge.sh), que serve arquivos estáticos. Por ser apenas o front-end (a API fica em outro lugar), a hospedagem estática é suficiente e não exige um servidor rodando, como seria no Render.

# 1. gerar a versão web
npx expo export --platform web

# 2. garantir que as rotas (ex.: /painel, /login) funcionem ao recarregar
cp dist/index.html dist/200.html

# 3. publicar
npm install -g surge
surge dist SEU-DOMINIO.surge.sh

Para atualizar o site, repita os três passos usando o mesmo domínio.

## Equipe

- Mobile (Expo): _seu nome_
- Backend: _nome do colega_
- Painel web: _nome do colega_

## Observações

- O botão **Enviar** da solicitação de possível dono ainda valida os campos e mostra a confirmação. Falta o backend disponibilizar uma rota para gravar as solicitações (ex.: `POST /api/produtos/:id/solicitacoes`).
- O botão **Editar** do painel ainda não foi implementado.