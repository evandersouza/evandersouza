Memorial Virtual
================

Aplicação web para criar páginas de homenagem (memoriais) com biografia, fotos, vídeos e mural de mensagens.

Stack
-----
- Next.js (pages router)
- TailwindCSS
- API Routes (Node.js/Express-like)
- Autenticação via JWT em cookie httpOnly (simples)
- Armazenamento local em JSON (demo)

Requisitos
----------
- Node.js 18+

Instalação e execução
---------------------
1. Instale dependências:
   - `npm install`
2. Execute em desenvolvimento:
   - `npm run dev`
3. Acesse:
   - `http://localhost:3000`

Fluxo principal
---------------
- Landing page em `/`
- Planos/checkout simulado em `/checkout`
- Registro/Login em `/login` (cria cookie de sessão)
- Dashboard protegido (cliente) em `/dashboard` para criar memorial
- Página pública do memorial em `/{slug}`

Notas
-----
- Este projeto usa JSON em `data/` para armazenar usuários e memoriais.
- Uploads de fotos são embutidos como data URL (base64) para simplificar a demo.
- Para produção, substitua por banco de dados e storage (S3/Firebase) e gateway real (Stripe).

Exemplo
-------
- Após criar um memorial chamado "James Henry Smith", a página gerada ficará acessível em `/james-henry-smith`.

