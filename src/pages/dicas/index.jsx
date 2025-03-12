import { Link } from "react-router-dom";
import "./index.scss";
import {  useRef } from "react";
import dica from "../../assets/image/dicas.png"

export default function Dicas() {
    const posturesRef = useRef(null);
    const stretchesRef = useRef(null);
    const soundsToMeditateRef = useRef(null)
    const environmentPreparationRef = useRef(null)
    return(
        //podcats e dicas de livros não entrarar nas pesquisas
        <div className="Dicas">
            <div className="header">

                <img className="logo" src="assets/image/logo.png" alt="" />
                <h1 className="logotipo">MeTopioási</h1>
             <div className="searches">
                <button className="postures" onClick={() => posturesRef.current.scrollIntoView({ behavior: 'smooth' })}>Tipos de posturas</button>
                <button className="stretches" onClick={() => stretchesRef.current.scrollIntoView({ behavior: 'smooth'})}>Alongamentos</button>
                <button className="soundsToMeditate" onClick={() => soundsToMeditateRef.current.scrollIntoView({ behavior:'smooth'})}>Sons para meditar</button>
                <button className="environmentPreparation" onClick={() => environmentPreparationRef.current.scrollIntoView({ behavior:'smooth'})}>Preparo de ambiente</button>
                <Link to={"/"}>
                  <button className="home">Home</button>
                </Link>
                </div>
            </div>
            <div className="imgTree">
                <div className="imgg">
                    <img src={dica} alt="çççççççççççç" />
                </div>
            </div>
            <div className="med"> <h1>Dicas</h1>
    
    <h2>como ter uma melhor meditação</h2>
    <ol>
        <li> Encontre um local calmo.</li>
        <li>Escolha uma postura confortável.</li>
        <li> Fique atento à sua respiração.</li>
        <li> Foco e concentração.</li>
    </ol>   </div>
            <div className="tips">
            </div>
            <div className="typesPostures" ref={posturesRef}>
            </div>

            <div className="stretches"  ref={stretchesRef}>

            </div>

            <div className="soundsToMeditate" ref={soundsToMeditateRef}>
                <h1>Sons para voçe meditar</h1>
                <p>Os sons podem desempenhar um papel fundamental na meditação porque ajudam a criar um ambiente de relaxamento, concentração e equilíbrio emocional. Eles podem servir como um ponto de foco, ajudar a desacelerar os pensamentos e induzir estados de calma ou introspecção. Aqui estão alguns exemplos de sons que são frequentemente utilizados para meditação e seus benefícios:
                </p>
                    <div className="nature">
                        <h2>Sons de natureza</h2>
                        <p>
                        Exemplos: Ondas do mar, canto de pássaros, chuva suave, vento nas árvores.
                    Por que são bons?: Sons da natureza evocam tranquilidade e reconexão com o ambiente natural, ajudando a reduzir o estresse e melhorar o foco. Estudos mostram que sons naturais podem diminuir os níveis de cortisol (hormônio do estresse) no corpo.
                        </p>
                        <p>
                            <b>Links do spotify:</b>
                        </p>
                    </div>
                    <div>
                        <h2>Música Instrumental Suave</h2>
                        <p>
                        Exemplos: Flautas, piano, harpa, ou instrumentos como o sitar.
Por que são bons?: Sons harmônicos e ritmos suaves criam uma atmosfera que ajuda a desacelerar a mente. Além disso, a ausência de letras reduz distrações, facilitando a concentração.

                        </p>
                        <p>
                            <b>Links do spotify</b>
                        </p>
                    </div>

                    <div>
                        <h2>Batidas Binaurais</h2>
                        <p>
                        Exemplos: Sons de baixa frequência ajustados para o cérebro em frequências como alfa (8-14 Hz) ou teta (4-8 Hz).
Por que são bons?: Essas batidas sincronizam as ondas cerebrais para estados mais relaxados ou focados. Estudos indicam que isso pode ajudar a reduzir a ansiedade e facilitar a meditação profunda.

                        </p>
                        <p>
                            <b>Links do spotify</b>
                        </p>
                    </div>
                    <div>
                        <h2>Mantras ou Cânticos</h2>
                        <p>
                        Exemplos: "Om", cânticos tibetanos, ou mantras pessoais.
Por que são bons?: A repetição de sons vocais cria um ponto de foco que acalma a mente e ajuda a entrar em um estado meditativo. As vibrações também têm efeitos físicos que relaxam o corpo.

                        </p>
                        <p>
                            <b>Links do spotify</b>
                        </p>
                    </div>
            </div>
            
            <div className="environmentPreparation" ref={environmentPreparationRef}>

            </div>

        </div>
    )
}