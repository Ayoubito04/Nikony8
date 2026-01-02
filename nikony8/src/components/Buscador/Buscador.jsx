import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaMapMarkerAlt, FaListUl, FaChevronRight } from 'react-icons/fa';
import './Buscador.css';
import { FaUniversity, FaLaptop, FaPaw, FaHome, FaPlane } from 'react-icons/fa';
const Buscador = () => {
  const navigate = useNavigate();
  
  // Estado para guardar lo que escribe el usuario
  const [busqueda, setBusqueda] = useState({
    keyword: '',
    location: '',
    category: ''
  });

  // Actualizar estado al escribir
  const handleChange = (e) => {
    setBusqueda({
      ...busqueda,
      [e.target.name]: e.target.value
    });
  };

  // Función al pulsar el botón "BUSCAR"
  const handleSearch = (e) => {
    e.preventDefault();
    // Redirige a la página /explorar enviando los datos en la URL
    // Ejemplo: /explorar?q=pizza&loc=madrid&cat=restaurantes
    navigate(`/explorar?q=${busqueda.keyword}&loc=${busqueda.location}&cat=${busqueda.category}`);
  };

  return (
    
    <div className="buscador-container">
      <form className="buscador-form" onSubmit={handleSearch}>
        
        {/* Campo 1: Palabras Clave */}
        <div className="input-group">
          <FaSearch className="input-icon" />
          <input 
            type="text" 
            name="keyword"
            placeholder="¿Qué estás buscando?" 
            value={busqueda.keyword}
            onChange={handleChange}
          />
        </div>

        {/* Campo 2: Ubicación */}
        <div className="input-group">
          <FaMapMarkerAlt className="input-icon" />
          <input 
            type="text" 
            name="location"
            placeholder="Todas las ubicaciones" 
            value={busqueda.location}
            onChange={handleChange}
          />
          {/* Opcional: Podrías cambiar este input por un <select> si tienes ubicaciones fijas */}
        </div>

        {/* Campo 3: Categoría */}
        <div className="input-group">
          <FaListUl className="input-icon" />
          <select 
            name="category" 
            value={busqueda.category} 
            onChange={handleChange}
            className="select-input"
          >
            <option value="">Todas las Categorías</option>
            <option value="restaurantes">Restaurantes</option>
            <option value="hoteles">Hoteles</option>
            <option value="servicios">Servicios</option>
            <option value="tiendas">Tiendas</option>
          </select>
        </div>

        {/* Botón de Buscar */}
        <button type="submit" className="btn-search">
          BUSCAR AHORA <FaChevronRight style={{ marginLeft: '8px' }}/>
        </button>
        <div>
            <ul>
                <li><FaUniversity /></li>
                <li><FaLaptop /></li>
                <li><FaPaw /></li>
                <li><FaHome /></li>
                <li><FaPlane /></li>
            </ul>
        </div>

      </form>

    </div>
  );
};

export default Buscador;