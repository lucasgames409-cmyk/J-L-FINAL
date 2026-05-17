import './App.css'

export default function App() {

  function comprar(produto){
    alert(`Você comprou: ${produto}`)
  }

  return (
    <div className="site">

      <header className="header">

        <h1>J&L Lopes</h1>

        <nav>
          <button>Home</button>
          <button>Produtos</button>
          <button>Contato</button>
          <button className="login">Login</button>
        </nav>

      </header>

      <section className="hero">

        <div className="heroText">

          <span className="tag">
            NOVA COLEÇÃO 2026
          </span>

          <h2>
            Moda Cyber Punk
          </h2>

          <p>
            Estilo premium futurista com neon e fundo escuro.
          </p>

          <div className="heroButtons">

            <button className="cyber">
              Ver Coleção
            </button>

            <button className="premium">
              Premium
            </button>

          </div>

        </div>

        <img
          className="heroImage"
          src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1200&auto=format&fit=crop"
          alt="Moda"
        />

      </section>

      <section className="produtos">

        <div className="card">

          <img
            src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop"
            alt=""
          />

          <div className="info">

            <h3>Jaqueta Neon</h3>

            <p>
              Coleção exclusiva Cyber Punk
            </p>

            <span>R$ 299,90</span>

            <button onClick={() => comprar('Jaqueta Neon')}>
              Comprar
            </button>

          </div>

        </div>

        <div className="card">

          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop"
            alt=""
          />

          <div className="info">

            <h3>Moletom Black</h3>

            <p>
              Linha premium urbana
            </p>

            <span>R$ 199,90</span>

            <button onClick={() => comprar('Moletom Black')}>
              Comprar
            </button>

          </div>

        </div>

        <div className="card">

          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop"
            alt=""
          />

          <div className="info">

            <h3>Camiseta Street</h3>

            <p>
              Moda urbana exclusiva
            </p>

            <span>R$ 89,90</span>

            <button onClick={() => comprar('Camiseta Street')}>
              Comprar
            </button>

          </div>

        </div>

      </section>

      <section className="beneficios">

        <div className="box">
          <h3>Entrega Rápida</h3>
          <p>Receba seus produtos rapidamente.</p>
        </div>

        <div className="box">
          <h3>Pagamento via PIX</h3>
          <p>Pagamento instantâneo e seguro.</p>
        </div>

        <div className="box">
          <h3>Qualidade Premium</h3>
          <p>Roupas exclusivas e de alta qualidade.</p>
        </div>

      </section>

      <section className="newsletter">

        <h2>Receba Novidades</h2>

        <p>
          Cadastre seu e-mail para promoções e lançamentos.
        </p>

        <div className="newsletterBox">

          <input
            type="email"
            placeholder="Digite seu e-mail"
          />

          <button>
            Inscrever
          </button>

        </div>

      </section>

      <footer className="footer">

        <h2>J&L Lopes</h2>

        <p>
          Moda Cyber Punk Premium
        </p>

        <div className="socials">

          <button>Instagram</button>
          <button>WhatsApp</button>
          <button>TikTok</button>

        </div>

      </footer>

    </div>
  )
}