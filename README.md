Rick & Morty SPA: Explore o Multiverso
Bem-vindo ao repositório da Single-Page Application (SPA) Rick & Morty! Este projeto é uma plataforma interativa para explorar os personagens e episódios da icônica série de animação, construída com o framework Angular.

Visão Geral do Projeto
O objetivo principal desta aplicação é proporcionar uma experiência de navegação fluida e intuitiva. Em vez de recarregar a página a cada clique, a SPA carrega o conteúdo dinamicamente, tornando a exploração do universo de Rick e Morty rápida e agradável.

A aplicação é uma demonstração prática do uso de ferramentas e conceitos modernos do desenvolvimento web, focada na performance e na experiência do usuário.

Funcionalidades Chave
As funcionalidades a seguir foram cuidadosamente implementadas para oferecer uma experiência de exploração completa:

Navegação Intuitiva: Um painel de controle (dashboard) com um menu lateral fixo permite que o usuário navegue facilmente entre as seções de personagens e episódios.

Listas com Carregamento Infinito: As listas de personagens e episódios carregam os dados gradualmente à medida que o usuário rola a página, garantindo um desempenho rápido sem sobrecarregar o navegador.

Histórico de Navegação: O aplicativo salva o seu histórico de navegação recente, exibindo as últimas páginas visitadas no menu lateral para acesso rápido.

Busca Global Inteligente: Um campo de busca universal permite filtrar as listas por nome ou, de forma mais eficiente, buscar um item específico por seu ID, levando o usuário diretamente para a página de detalhes correspondente.

Páginas de Detalhes: Ao clicar em qualquer personagem ou episódio, o usuário é direcionado para uma página dedicada com todas as informações detalhadas sobre o item selecionado.

Tecnologias Utilizadas
Este projeto foi construído sobre uma base robusta de tecnologias modernas:

Angular: O framework principal para a construção da SPA.

TypeScript: Usado para adicionar tipagem estática, tornando o código mais seguro e escalável.

Angular Signals: O estado reativo da aplicação é gerenciado com Signals, uma funcionalidade do Angular que otimiza as atualizações de interface.

Rick and Morty API: A fonte de dados aberta e pública utilizada para popular a aplicação.

Como Executar o Projeto
Para executar este projeto localmente, siga os seguintes passos:

Clone este repositório para sua máquina local.

Navegue até o diretório do projeto no seu terminal.

Execute npm install para instalar todas as dependências.

Execute ng serve para iniciar a aplicação.

Abra seu navegador e acesse http://localhost:4200 para ver a SPA em funcionamento.