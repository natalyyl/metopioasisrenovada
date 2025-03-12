import "./index.scss";


export default function Login() {
    return(
        <div class="main">
        <div class="login">
            <div class="leftside">
                <img class="imgic" src="assets/image/ico.png" alt=""/>
                <h1 class="titulo">Bem-vindo ao metopioasis</h1>
                <h2 class="introducao">Faça login ou realize seu cadastro para conteudos exclusivos</h2>
            </div>
            <div class="rightside">
                <p class="tituloRight">Metopioasis</p>
                <p class="loginRight">Login</p>
                <input class="input" type="text" placeholder="Digite seu login"/>
                <p class="senhaRight">senha</p>
                <input class="input"  type="text" placeholder="Digite seu senha"/>
                <div class="open">
                    <button>Entra</button>
                </div>
                
                <p class="cadastro">Não possui conta ainda <a href="">cadastre-se</a></p>
    
            </div>
        </div>
    </div>
    )
}
   
 