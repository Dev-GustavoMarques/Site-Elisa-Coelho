// Abertura: a parede de telas vem antes de qualquer texto.
import { arquivo, linkWhatsApp } from '../dados/config.js';

// A ordem importa: o CSS posiciona cada foto da parede pela posição.
const parede = [
  'proa de um barco azul e branco na areia, com o mar ao fundo',
  'caravela navegando ao pôr do sol',
  'duas araras-canindé abraçadas',
  'girassóis sob o céu azul',
  'rua com casas coloridas',
];

export default function Abertura() {
  return (
    <section className="abertura" id="inicio">
      <div className="parede">
        {parede.map((descricao, i) => (
          <img key={descricao} src={arquivo(`fotos/parede-${i + 1}.jpg`)} alt={`Tela: ${descricao}`} />
        ))}
      </div>
      <div className="chamada">
        <h1>Telas originais, pintadas à mão no Maranhão</h1>
        <div>
          <p>Elisa Coelho é artista plástica. Pinta o mar, os pássaros, as flores e as lembranças de fazenda, e também transforma a sua foto em tela.</p>
          <div className="botoes">
            <a className="botao cheio" href="#telas">Ver as telas</a>
            <a className="botao" href={linkWhatsApp('Olá, Elisa! Vi seu site e gostaria de encomendar uma tela.')}>Encomendar uma tela</a>
          </div>
        </div>
      </div>
    </section>
  );
}
