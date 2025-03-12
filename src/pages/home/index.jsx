import "./index.scss"
import Cabecalho from "../../components/cabecalho"

export default function Home() {
    return(//pensar em fazer outras paginas com diario e metas
        <div className="Home">
        <Cabecalho dicas='Dicas' habito='Desenvolvendo o habito' ervas='Limpeza'/>
            <div className="container">
                <div className="metoImage">
                    <img src="assets/image/MeTopioásiS.png" alt="MeTopioásiS imagem" />
                </div>
                <div className="metoText">
                    <h1>Que tal começarmos? </h1>
                    <p>Tire um momento para avaliar como está a sua serenidade hoje. Em seguida, compartilhe o que está sentindo em nossa Caixinha de Despejo.</p>
                    <p><b>Obs:</b> Tudo o que você escrever na caixinha será descartado e não será salvo. Sinta-se à vontade para ser livre e sincero!</p>
                </div>
              
            </div>
            <div className="box">
                    <h1>Caixa do despejo</h1>
                    <textarea placeholder="Desabe seus sentimentos a vontade" className='textarea' name="" id=""></textarea>
                </div>


        </div>
    )
}