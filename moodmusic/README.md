### Divisão de Conteúdo para o Projeto MoodMusic

#### Sobre o Projeto:
 O MoodMusic é uma aplicação web que foi criada para os que gostam de conhecer novas músicas mas não sabem onde procurar, você seleciona a vibe do momento e criamos uma playlist com músicas, imagens e artes que combinam com o humor solicitado!

- Divisão de responsabilidades:
  - Ana Luiza - Layout:
    - Flexbox 
    - Grid
    - styles.css
    - desing funcional
    - Verificar funcionalidades
  
  - Beatriz - API de músicas:
    - music.js 
    - Fetch => API Spotify
    - Renderizar cards
    - Verificar funcionalidade
  
  - Diana - API de imagens/artes:
    - images.js
    - Fetch => Unsplash
    - Renderizar galeria
    - Verificar funcionalidade

  - Kemilyn - Interatividade + Armazenamento: 
    - Criar botões de humor
    - LocalStorage para salvar os botões clicados
    - anime.js para animações
    - Verificar funcionalidades

- Estrutura de pastas ideal:
  - moodmusic/
    - server/
      - index.js          # Todos (configuração do servidor Express)
      - .env              # Todos (chaves de API)
    - src/
      - index.html        # Ana Luiza (estrutura da página)
      - styles.css        # Ana Luiza (Flexbox + Grid + responsividade)
      - app.js            # Kemilyn (integração dos módulos e interatividade)
      - api/
        - music.js       # Beatriz (fetch playlists Spotify)
        - images.js      # Diana (fetch imagens Unsplash)
      - ui/
        - layout.js      # Ana Luiza (header, footer, estrutura visual)
        - cards.js       # Beatriz (renderização dos cards de músicas)
        - gallery.js     # Diana (renderização da galeria de imagens)
      - utils/
        - storage.js     # Kemilyn (localStorage para vibes favoritas)
        -  state.js       # Kemilyn (estado global: humor atual, favoritos)
    - package.json         # Todos (dependências e scripts)
    - README.md            # Todos (documentação do projeto)  