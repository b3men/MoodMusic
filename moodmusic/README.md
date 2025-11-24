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
    - layout/
      - index.html        # Layout e configuração
      - styles.css        
      - .gitignore         
      - vite/             # Configuração do Vite
      - node_modules/     # Dependências
    - music/  
      - main.js           # API de músicas
      - music.js      
    - images/ 
      - image.js          # API de imagens/artes
      - storage.js       
    - README.md            