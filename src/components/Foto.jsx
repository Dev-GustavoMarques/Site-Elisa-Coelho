// Mostra a foto da obra ou, se ainda não houver, um espaço reservado.
export default function Foto({ obra }) {
  if (!obra.foto) {
    return <div className="foto foto--vazia">Foto em breve</div>;
  }
  // BASE_URL mantém o caminho certo mesmo se o site ficar numa subpasta.
  const src = `${import.meta.env.BASE_URL}obras/${obra.foto}`;
  return <img className="foto" src={src} alt={obra.titulo} loading="lazy" />;
}
