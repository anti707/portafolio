import { Container, Row } from 'react-bootstrap';
import gato from '../assets/images/gato.webp'
import  ProyectCard from '../components/organisms/ProyectCard.jsx';
import Proyecto from '../Data/Proyecto.js';
import '../styles/pages/card.css'
import '../styles/pages/Home.css'
import "../styles/pages/contacto.css"
import NoticiasCard from '../components/organisms/NoticiasCard.jsx';
import noticia from '../Data/Noticia.js'
import Contacto from '../components/organisms/Contacto.jsx';


function Home() {
 return (
  <>
  <div className='fondo'>
   <Container className="welcome">
    <img className='image' src={gato} alt="facereveal" />
     <h1 className='titulo'>Antonia Tapia</h1>
     <p className='sub'>(˶o⩊o˶)</p>
     <p className='sub'>estudio informatica y amo los gatos</p>
     <p className='sub'> ₍^. .^₎⟆ mi mayor pasion es el terror y todo lo que tenga que ver con el mundo obscuro ₍^. .^₎⟆ </p> 
     <p className='sub'>⏔⏔⏔ ꒰ ᧔ෆ᧓ ꒱ ⏔⏔⏔ </p>
   </Container>

  </div>

    <div className='fon'>
      <Container className='pro'>
        <div>
          <h2 className='subt'>proyectos</h2>
          <div className='spice'>
            {Array.isArray(Proyecto) && Proyecto.map((item) => (<ProyectCard key={item.id}
            proyect={item} />
            ))}
          </div>
        </div> 
      </Container>
    </div>


    <div className='fon'>
      <Container className='not'>
        <div>
          <h2 className='subt'> Noticias</h2>
          <div className='spice'>
            {Array.isArray(noticia) && noticia.map((item) => (<NoticiasCard key={item.id}
            noticia={item} />
            ))}
          </div>
        </div>
      </Container>
    </div>
    

    <div className='fonC'>
      <Container>     
          <h2 className='sub'>Contacto</h2>
          <Contacto/>  
      </Container>
    </div>
  </>
 );

}


export default Home;