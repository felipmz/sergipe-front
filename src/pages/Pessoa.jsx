import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { pessoas } from '../data';
import Page from '../components/Page';
import Breadcrumb from '../components/Breadcrumb';
import Photo from '../components/Photo';

export default function Pessoa() {
  const { id } = useParams();
  const perfil = pessoas.find((pessoa) => pessoa.id === id);

  if (!perfil) return <Page title="Perfil não encontrado" />;

  return (
    <div className="container article-detail">
      <Breadcrumb items={[['Vozes', '/vozes'], [perfil.nome]]} />
      <span className="eyebrow">Vozes · {perfil.local}</span>
      <h1>{perfil.titulo}</h1>
      <p className="lead">{perfil.resumo}</p>
      <p className="source">Entrevista por {perfil.entrevistadora}</p>
      {perfil.foto && <Photo id={perfil.foto} />}
      <div className="prose">
        {perfil.paragrafos.map((paragrafo) => <p key={paragrafo}>{paragrafo}</p>)}
        {perfil.audio && (
          <section>
            <h2>Trecho em áudio</h2>
            <p>{perfil.audio.titulo}</p>
            <audio className="interview-audio" controls preload="none" src={perfil.audio.src} aria-label={perfil.audio.titulo} />
            <details>
              <summary>Transcrição do trecho <ChevronDown size={18} /></summary>
              {perfil.audio.transcricao.map(([pessoa, fala]) => (
                <p key={pessoa}><strong>{pessoa}</strong> — {fala}</p>
              ))}
            </details>
          </section>
        )}
        {perfil.artesasDaFeira?.length > 0 && (
          <section className="interview-fair">
            <h2>As artesãs da feira</h2>
            {perfil.fotoDoGrupo && <Photo id={perfil.fotoDoGrupo} />}
            <ul className="fair-artisans">
              {perfil.artesasDaFeira.map(([nome, trabalho]) => (
                <li key={nome}><strong>{nome}</strong> — {trabalho}</li>
              ))}
            </ul>
            {perfil.fotos?.length > 0 && (
              <>
                <h3>Peças expostas na feira</h3>
                <div className="photo-gallery">
                  {perfil.fotos.map((foto) => <Photo key={foto} id={foto} />)}
                </div>
              </>
            )}
          </section>
        )}
        <Link className="text-link" to="/vozes">Voltar às vozes <ArrowRight size={17} /></Link>
      </div>
    </div>
  );
}
