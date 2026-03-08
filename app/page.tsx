import Header from "../components/Header"

export default function Home() {
  return (
    <main>
      <Header />

      <div style={{padding:40,fontFamily:"Arial"}}>
        <h1>Plataforma de Vídeos com IA</h1>

        <p>
          Este sistema irá gerar vídeos automaticamente usando inteligência artificial.
        </p>

        <p>
          Em breve você poderá criar vídeos a partir de um tema ou ideia.
        </p>

        <hr style={{margin:"30px 0"}} />

        <p>
          Status do projeto: sistema em desenvolvimento 🚧
        </p>
      </div>
    </main>
  )
}