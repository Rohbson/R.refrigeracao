# R.refrigeracao
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ClimaTech | Instalação e Manutenção de Ar-Condicionado</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="topo">
    <div class="container nav">
      <a href="#" class="logo">R.refrigeração<span></a>
      <nav>
        <a href="#servicos">Serviços</a>
        <a href="#sobre">Diferenciais</a>
        <a href="#contato" class="btn-nav">Solicitar Orçamento</a>
      </nav>
    </div>
  </header>

  <section class="hero">
    <div class="container hero-grid">
      <div>
        <h1>Instalação e Manutenção de Ar-Condicionado</h1>
        <p>Atendimento técnico especializado para residências e empresas em Fortaleza e região. Mais eficiência, ar puro e economia de energia.</p>
        <a href="#contato" class="btn-primary">Agendar Visita Técnica</a>
      </div>
      <div class="hero-img">
        <img src="images/hero.jpg" alt="Técnico realizando manutenção em ar-condicionado split" />
      </div>
    </div>
  </section>

  <section id="servicos" class="secao">
    <div class="container">
      <h2>Nossos Serviços</h2>
      <p class="subtitulo">Soluções completas para manter seu ambiente sempre climatizado.</p>

      <div class="cards">
        <article class="card">
          <img src="images/instalacao.jpg" alt="Instalação de ar-condicionado split" />
          <div class="card-body">
            <h3>Instalação</h3>
            <p>Instalação de aparelhos Split, Inverter e Multi-Split dentro das normas técnicas, garantindo vedação, vácuo e desempenho ideal.</p>
          </div>
        </article>

        <article class="card">
          <img src="images/manutencao.jpg" alt="Manutenção corretiva de ar-condicionado" />
          <div class="card-body">
            <h3>Manutenção Corretiva</h3>
            <p>Diagnóstico preciso para vazamentos, ruídos, falhas elétricas, recarga de fluido refrigerante e troca de componentes.</p>
          </div>
        </article>

        <article class="card">
          <img src="images/preventiva.jpg" alt="Limpeza e manutenção preventiva de ar-condicionado" />
          <div class="card-body">
            <h3>Manutenção Preventiva</h3>
            <p>Higienização completa, limpeza de filtros e serpentinas para evitar fungos, maus odores e aumentar a vida útil do equipamento.</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section id="sobre" class="secao secao-alt">
    <div class="container">
      <h2>Por que escolher a R.refrigeração?</h2>
      <div class="diferenciais">
        <div>
          <h3>Atendimento Rápido</h3>
          <p>Agendamento flexível e pontualidade na visita técnica.</p>
        </div>
        <div>
          <h3>Garantia no Serviço</h3>
          <p>Trabalho limpo, organizado e com garantia de execução.</p>
        </div>
        <div>
          <h3>Economia Real</h3>
          <p>Aparelho bem regulado e limpo consome menos energia elétrica.</p>
        </div>
      </div>
    </div>
  </section>

  <section id="contato" class="secao">
    <div class="container contato-grid">
      <div>
        <h2>Peça seu Orçamento</h2>
        <p>Preencha o formulário ao lado ou chame diretamente pelo WhatsApp. Retornamos o mais rápido possível.</p>
        <ul class="info-contato">
          <li><strong>Telefone / WhatsApp:</strong> (85) 99999-9999</li>
          <li><strong>E-mail:</strong> contato@suaempresa.com.br</li>
          <li><strong>Atendimento:</strong> Seg a Sáb, 08h às 18h</li>
        </ul>
      </div>

      <form id="form-contato" class="form">
        <label for="nome">Nome</label>
        <input type="text" id="nome" name="nome" placeholder="Seu nome" required />

        <label for="telefone">Telefone / WhatsApp</label>
        <input type="tel" id="telefone" name="telefone" placeholder="(85) 90000-0000" required />

        <label for="servico">Serviço desejado</label>
        <select id="servico" name="servico" required>
          <option value="Instalação">Instalação de Ar-Condicionado</option>
          <option value="Manutenção Corretiva">Manutenção Corretiva</option>
          <option value="Manutenção Preventiva">Manutenção Preventiva / Limpeza</option>
        </select>

        <label for="mensagem">Detalhes</label>
        <textarea id="mensagem" name="mensagem" rows="4" placeholder="Informe o modelo (se souber), quantidade de aparelhos ou o problema apresentado."></textarea>

        <button type="submit" class="btn-primary">Enviar pelo WhatsApp</button>
        <p id="status-form" class="status-form"></p>
      </form>
    </div>
  </section>

  <footer class="rodape">
    <div class="container">
      <p>&copy; 2026 R.refrigeração. Todos os direitos reservados.</p>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>
