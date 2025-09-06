import { Link } from "react-router-dom";
import "./index.scss";
import {  useRef } from "react";
import dica from "../../assets/image/arvore13.png"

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
                <h1 className="logotipo">MeTopioásis</h1>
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
                    <img src="../../assets/image/arvore13.png" alt="arvore" />
                </div>
                <div className="mts">
                    <h1>MTS</h1>
                    <p className="pum">
                        Em meio à correria do dia a dia, parar por alguns minutos pode ser o que você mais precisa. A meditação ajuda a acalmar a mente, aliviar o estresse, melhorar o foco e cuidar da saúde do corpo e da mente.
                    </p>
                    <p className="pdois">
                        Você não precisa de experiência, só de vontade. Comece com poucos minutos por dia e sinta a diferença: mais equilíbrio, clareza e bem-estar.
                    </p>
                </div>
            </div>
            <div className="incentive">
                <p>Dê esse passo por você. Medite. Viva melhor.</p>
            </div>

            <div className="med">
                 <h1>Dicas</h1>
                    <h2>como ter uma melhor meditação</h2>
                 <ou>
        <li>Encontre um local calmo.</li>
        <li>Escolha uma postura confortável.</li>
        <li>Fique atento à sua respiração.</li>
        <li>Foco e concentração.</li>
                 </ou>  
            </div>
            <div className="tips">
            </div>
            <div className="typesPostures" ref={posturesRef}>
            </div>

            <div className="stretches"  ref={stretchesRef}>

            </div>

            <div className="soundsToMeditate" ref={soundsToMeditateRef}>


               <div className="sonsExplica">

                    <div className="bola2">
                      <img src="./assets/image/bola2.png" alt="" />
                    </div>
                     <h1 className="sonsTitulo">Sons para voçe meditar</h1>
                <p>Os sons podem desempenhar um papel fundamental na meditação porque ajudam a criar um ambiente de relaxamento, concentração e equilíbrio emocional. Eles podem servir como um ponto de foco, ajudar a desacelerar os pensamentos e induzir estados de calma ou introspecção. Aqui estão alguns exemplos de sons que são frequentemente utilizados para meditação e seus benefícios:
                </p>
                <div className="bola1">
                    <img clas src="./assets/image/bola1.png" alt="" />
                </div>

               </div>

                <div className="sonsUm">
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

                </div>
                   
                   <div className="sonsDois">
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
            </div>
            
            <div className="environmentPreparation" ref={environmentPreparationRef}>
                <div className="environment">
                  <div>  
                    <h1>Preparando o ambiente</h1>
                       <p>
                         escolha um local tranquilo, livre de distrações, com iluminação suave e cores relaxantes. Utilize elementos naturais como plantas e pedras, e crie uma atmosfera aconchegante com música suave ou sons da natureza.
                       </p>
                    </div>
                    
                  <div className="bubbles">
                     <div> <p><h2>Escolha um local:</h2> Opte por um lugar calmo e silencioso em sua casa, onde você possa se sentir confortável e sem interrupções. Pode ser um canto do quarto, um espaço na varanda ou até mesmo um jardim, se o clima permitir.</p></div>
                    <div><p><h2>Escolha um local:</h2> Opte por um lugar calmo e silencioso em sua casa, onde você possa se sentir confortável e sem interrupções. Pode ser um canto do quarto, um espaço na varanda ou até mesmo um jardim, se o clima permitir.</p></div>
                </div>      
                <div className="bubbles">
                     <div><p><h2>Cores e iluminação:</h2> Cores claras e tons pastéis ajudam a criar uma atmosfera relaxante. Use iluminação suave, como velas ou luminárias com luz indireta, para criar um ambiente mais sereno e acolhedor.</p></div>  
                    <div><p><h2>Elementos naturais: </h2>Adicione elementos da natureza, como plantas, pedras, madeira ou até mesmo uma fonte de água, para trazer uma sensação de paz e conexão com o ambiente.</p></div>
                    <div><p><h2>Conforto:</h2> Use uma almofada confortável para meditar sentado no chão ou uma poltrona com apoio. Mantenha o espaço organizado e livre de objetos que possam te distrair durante a prática.</p></div>     
                </div>
                   
                </div>
            </div>

        </div>
    )
}