# Site do 5º Torneio Recife de Basquete

## O que está incluído
- Página pública responsiva com jogos, filtros, classificação e equipes.
- Painel de organização com login para lançar/corrigir placares e editar data, horário, ginásio e equipes de uma partida.
- Atualização compartilhada em tempo real via Supabase Realtime.
- Identidade visual inspirada no cartaz oficial enviado.
- Programação inicial importada da planilha `Tabela_Atualizada_Torneio_Recife_2026.xlsx` (80 partidas).

## Importante
O projeto está pronto como pacote de site, mas ainda **não está publicado** e o painel compartilhado só funciona depois de conectar o Supabase. Não existe usuário/senha pré-configurado.

## Publicação gratuita sugerida
1. Crie uma conta gratuita no GitHub e um repositório público para o site.
2. Envie todos os arquivos desta pasta para o repositório.
3. No GitHub, abra Settings > Pages > Build and deployment e selecione Deploy from a branch, `main`, `/root`.
4. O GitHub Pages fornecerá um endereço gratuito `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.
5. Para o banco compartilhado: crie um projeto gratuito no Supabase.
6. No Supabase, abra SQL Editor e execute todo o conteúdo de `supabase_setup.sql`.
7. Em Authentication > Users, crie manualmente o e-mail e a senha da organização. Não habilite cadastro público.
8. Em Project Settings > API, copie Project URL e a chave publishable/anon.
9. Copie `config.example.js` para `config.js`, preencha as duas credenciais e envie `config.js` ao repositório.
10. Recarregue o site. A equipe administrativa entra pelo botão “Área da organização”.

## Segurança
- Use somente a chave pública anon/publishable no `config.js`.
- Nunca publique `service_role`.
- Crie somente usuários de confiança para a organização. A política de atualização do SQL autoriza usuários autenticados; portanto, não crie contas para visitantes.
- Para um ambiente mais robusto, podemos restringir as permissões por uma tabela específica de administradores e ativar autenticação multifator.

## Observações sobre a tabela
- Os confrontos iniciais foram importados da planilha de trabalho existente.
- A classificação é calculada a partir dos placares inseridos, com pontuação provisória de 2 pontos por vitória e 1 por derrota. Confirmar os critérios oficiais do regulamento antes de divulgar classificação competitiva definitiva.
- A composição de grupos e critérios de desempate devem ser validados pela organização.
- O painel permite editar placares, data, horário, ginásio e nomes das equipes em cada partida. A gestão de logos de equipes, patrocinadores e identidade visual por upload ainda requer uma etapa adicional de painel/armazenamento.

## Arquivos
- `index.html`: página.
- `styles.css`: identidade visual e responsividade.
- `app.js`: filtros, classificação, login, edição de placares e sincronização.
- `seed.js`: carga local da programação.
- `config.example.js`: modelo de conexão.
- `supabase_setup.sql`: banco e carga inicial.


## Atualização de identidade visual (dezembro/2026)
O pacote atualizado incorpora os arquivos do ZIP `IDENTIDADE TORNEIO.zip`:
- Logo oficial e fundo oficial (fundo convertido para WebP para reduzir carregamento).
- Logos individuais das equipes nos confrontos, classificação, lista de equipes e painel.
- Área de patrocínio (Copergás) e apoio institucional (F5 Recovery, FPB, Mais Vida, Mirante Fardamentos, Secretaria de Educação do Governo de Pernambuco, Torcida e Toyolex).

### Como atualizar o repositório GitHub já existente
1. Extraia este pacote no computador.
2. No repositório existente, use Add file > Upload files.
3. Envie os arquivos novos/substituídos mantendo exatamente a estrutura de pastas.
4. O `index.html`, `app.js` e `styles.css` ficam na raiz e devem substituir os anteriores.
5. Envie a pasta `assets` completa. Ela contém `logo/`, `background/`, `teams/`, `sponsors/` e `support/`.
6. Faça Commit changes. Aguarde o GitHub Pages publicar e atualize o site com Ctrl+F5.

A atualização não altera o `seed.js` nem a estrutura dos 80 jogos existentes.
