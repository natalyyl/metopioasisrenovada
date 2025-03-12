import './index.scss';
import { Link } from 'react-router-dom';


export default function Cabecalho(props) {
    return(
        <div className="header">
        <img className="logo" src="assets/image/logo.png" alt="logo" />          
      <div className="logotipo">
             <h1>MeTopioasiS</h1>
      </div>
      <div className="navigation">
       
         <Link to="/">
            <button>{props.home} </button>
          </Link>
         <Link to="/dicas">
            <button>{props.dicas}</button>
         </Link>
         <Link to="/habitos">
         <button>{props.habito}</button>
         </Link>
         <Link to="/ervas">
         <button>{props.ervas}</button>
         </Link>
           

         
      </div>
        
    </div>
    )
}