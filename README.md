 # 🌎 World Clock v2.0.2

> Uma aplicação web moderna para consultar e acompanhar **fusos horários do mundo inteiro em tempo real**.

O **World Clock v2.0.2** transforma um simples relógio digital em uma plataforma visual para acompanhamento de diferentes horários ao redor do mundo.

A aplicação permite consultar cidades de diferentes países, pesquisar fusos horários, adicionar e remover localidades e acompanhar automaticamente a diferença entre **dia e noite**.

---

## 🚀 Versão 2.0.2

A versão **2.0.2** traz uma evolução significativa da primeira versão do projeto, deixando a aplicação mais completa, moderna e adequada para apresentação em portfólio.

### ✨ Principais atualizações

* 🌎 Sistema de múltiplos fusos horários
* 🕐 Relógios atualizados em tempo real
* 🔎 Pesquisa por cidade, país ou timezone
* ➕ Adição de novas localidades
* 🗑️ Remoção de cidades
* 💾 Armazenamento das cidades com `localStorage`
* ☀️ Identificação automática entre dia e noite
* 📅 Exibição da data de cada localização
* 📱 Layout responsivo
* 🎨 Interface completamente redesenhada
* 💜 Novo sistema visual com roxo, azul e verde
* ✨ Efeitos de gradiente e iluminação
* 🌐 Funcionamento sem backend ou API externa

---

## 🖥️ Preview

<!-- Adicione aqui uma imagem ou GIF do projeto -->

```text
🌎 WORLD CLOCK

Acompanhe o horário do mundo inteiro em tempo real.

┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                     12:45:32                                │
│                  São Paulo                                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘

🇧🇷 São Paulo       🇺🇸 Nova York       🇬🇧 Londres
   12:45:32            11:45:32            16:45:32

🇯🇵 Tóquio           🇦🇺 Sydney          🇦🇪 Dubai
   00:45:32            01:45:32            19:45:32
```

---

## 🛠️ Tecnologias

| Tecnologia              | Utilização                               |
| ----------------------- | ---------------------------------------- |
| **HTML5**               | Estrutura da aplicação                   |
| **CSS3**                | Layout, responsividade e efeitos visuais |
| **JavaScript ES6+**     | Lógica e funcionamento                   |
| **Intl.DateTimeFormat** | Formatação de datas e fusos horários     |
| **LocalStorage**        | Persistência das cidades                 |
| **Font Awesome**        | Ícones                                   |
| **Google Fonts**        | Tipografia                               |

---

## 🧠 Conceitos aplicados

O projeto foi desenvolvido utilizando conceitos fundamentais de desenvolvimento web:

* Manipulação do DOM
* Eventos JavaScript
* `setInterval()`
* Arrays e objetos
* Funções
* Métodos de filtragem
* `localStorage`
* Pesquisa dinâmica
* CSS Grid
* Flexbox
* Variáveis CSS
* Design responsivo
* Fusos horários com `Intl.DateTimeFormat`

---

## 🌍 Cidades e fusos horários

A aplicação conta com diversas localidades pré-configuradas:

| País                 | Cidade       |
| -------------------- | ------------ |
| 🇧🇷 Brasil          | São Paulo    |
| 🇧🇷 Brasil          | Rio Branco   |
| 🇦🇷 Argentina       | Buenos Aires |
| 🇺🇸 Estados Unidos  | Nova York    |
| 🇺🇸 Estados Unidos  | Los Angeles  |
| 🇨🇦 Canadá          | Toronto      |
| 🇬🇧 Reino Unido     | Londres      |
| 🇫🇷 França          | Paris        |
| 🇵🇹 Portugal        | Lisboa       |
| 🇷🇺 Rússia          | Moscou       |
| 🇦🇪 Emirados Árabes | Dubai        |
| 🇮🇳 Índia           | Mumbai       |
| 🇹🇭 Tailândia       | Bangkok      |
| 🇯🇵 Japão           | Tóquio       |
| 🇰🇷 Coreia do Sul   | Seul         |
| 🇨🇳 China           | Pequim       |
| 🇦🇺 Austrália       | Sydney       |
| 🇳🇿 Nova Zelândia   | Auckland     |

---

## 🔎 Pesquisa inteligente

O sistema permite pesquisar por:

```text
Tóquio
```

```text
Japão
```

ou diretamente pelo timezone:

```text
Asia/Tokyo
```

Os resultados são filtrados automaticamente enquanto o usuário digita.

---

## 💾 Persistência

As cidades adicionadas pelo usuário são armazenadas utilizando:

```javascript
localStorage
```

Dessa forma, ao fechar e abrir novamente o navegador, as localidades selecionadas permanecem salvas.

---

## ☀️ Sistema de dia e noite

Cada relógio possui um indicador visual para informar se naquele local é:

```text
☀️ Dia
```

ou:

```text
🌙 Noite
```

O status é atualizado automaticamente conforme o horário daquela região.

---

## 📂 Estrutura do projeto

```text
World-Clock/
│
├── index.html
├── style.css
├── script.js
│
└── README.md
```

---

## ⚙️ Como executar

### 1. Clone o repositório

```bash
git clone https://github.com/vfazano/World-Clock.git
```

### 2. Entre na pasta

```bash
cd World-Clock
```

### 3. Abra o projeto

Como a aplicação utiliza apenas HTML, CSS e JavaScript, você pode abrir diretamente:

```text
index.html
```

no navegador.

### Ou utilize o Live Server

No VS Code, instale a extensão **Live Server** e clique em:

```text
Go Live
```

---

## 🎨 Interface

A versão 2.0.2 utiliza uma identidade visual baseada em:

* 🌑 Tema escuro
* 💜 Roxo
* 💙 Azul
* 💚 Verde
* ✨ Gradientes
* 💡 Efeitos de iluminação
* 🧊 Cards modernos
* 📱 Responsividade

O objetivo é proporcionar uma experiência visual moderna, tecnológica e agradável.

---

## 🔮 Próximas versões

Possíveis funcionalidades futuras:

* 🌍 Mapa mundial interativo
* ⭐ Sistema de favoritos
* 🔔 Alarmes
* 🌓 Tema claro/escuro
* 🌦️ Previsão do tempo
* 🗺️ Seleção de cidades pelo mapa
* 📊 Comparação entre fusos horários
* 📱 PWA para instalação no celular
* 🌐 Mais cidades e fusos horários
* 🔗 Compartilhamento de horários

---

## 👨‍💻 Autor

### Vitor Fazano

Estudante de **Análise e Desenvolvimento de Sistemas**, focado em desenvolvimento de software, programação e evolução contínua na área de tecnologia.

**GitHub:**
https://github.com/vfazano

**LinkedIn:**
https://www.linkedin.com/in/vitorfazan0/

**Portfólio:**
https://vfazano.github.io/Portifolio-Fazano/

---

## 📌 Changelog

### v2.0.2 — World Clock

* Redesign completo da interface
* Implementação de múltiplos fusos horários
* Pesquisa de localidades
* Adição e remoção de cidades
* Persistência com LocalStorage
* Indicador de dia/noite
* Atualização em tempo real
* Layout responsivo
* Nova identidade visual
* Melhor organização do código
* Melhor experiência de usuário

### v1.0.0

* Relógio digital básico
* Exibição de horas, minutos e segundos
* Interface inicial com HTML, CSS e JavaScript

---

<div align="center">

## 🌎 World Clock

**Horários do mundo inteiro em um só lugar.**

Desenvolvido com 💜 por **Vitor Fazano**

⭐ Se este projeto foi útil ou interessante, considere deixar uma estrela no repositório.

</div>
