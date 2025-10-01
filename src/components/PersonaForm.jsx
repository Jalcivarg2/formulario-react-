// src/components/PersonaForm.jsx
import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:3000/api/personas';

const PersonaForm = () => {
  const [personas, setPersonas] = useState([]);
  const [formData, setFormData] = useState({
    id: '',
    dni: '',
    nombres: '',
    apellidos: '',
    fecha_nacimiento: '',
    genero: '',
    ciudad: ''
  });

  const ciudades = [
    "Guayaquil", "Manta", "Portoviejo", "Machala", "Esmeraldas",
    "Santo Domingo", "Quevedo", "La Libertad", "Salinas", "Playas",
    "Chone", "El Carmen", "Milagro", "Babahoyo", "Pasaje"
  ];

  useEffect(() => {
    cargarPersonas();
  }, []);

  const cargarPersonas = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setPersonas(data);
    } catch (err) {
      console.error('Error al cargar personas:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.dni || formData.dni.length !== 10 || !/^\d+$/.test(formData.dni)) {
      alert('DNI debe tener 10 dígitos numéricos');
      return;
    }
    if (!formData.nombres || !formData.apellidos || !formData.fecha_nacimiento || !formData.genero || !formData.ciudad) {
      alert('Todos los campos son obligatorios');
      return;
    }

    try {
      let res;
      if (formData.id) {
        res = await fetch(`${API_URL}/${formData.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
      } else {
        res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
      }

      if (res.ok) {
        alert(formData.id ? 'Actualizado correctamente' : 'Guardado correctamente');
        setFormData({ id: '', dni: '', nombres: '', apellidos: '', fecha_nacimiento: '', genero: '', ciudad: '' });
        cargarPersonas();
      } else {
        alert('Error al guardar los datos');
      }
    } catch (err) {
      alert('Error de conexión con el servidor');
      console.error(err);
    }
  };

  const handleEdit = (persona) => {
    setFormData(persona);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar?')) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (res.ok) {
        alert('Eliminado correctamente');
        cargarPersonas();
      } else {
        alert('Error al eliminar');
      }
    } catch (err) {
      alert('Error de conexión');
      console.error(err);
    }
  };

  const handleCancel = () => {
    setFormData({ id: '', dni: '', nombres: '', apellidos: '', fecha_nacimiento: '', genero: '', ciudad: '' });
  };

  return (
    <div className="container-fluid mt-3 p-3 bg-white rounded shadow-sm">
      <h2 className="text-center mb-4 text-primary">Registro de Personas</h2>

      <div className="card shadow-sm p-4 mb-5">
        <form onSubmit={handleSubmit}>
          <input type="hidden" name="id" value={formData.id} />

          <div className="mb-3">
            <label className="form-label">DNI (10 dígitos)</label>
            <input
              type="text"
              className="form-control"
              name="dni"
              value={formData.dni}
              onChange={handleChange}
              maxLength="10"
              inputMode="numeric"
              pattern="[0-9]*"
              required
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Nombres</label>
              <input
                type="text"
                className="form-control"
                name="nombres"
                value={formData.nombres}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Apellidos</label>
              <input
                type="text"
                className="form-control"
                name="apellidos"
                value={formData.apellidos}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Fecha de Nacimiento</label>
            <input
              type="date"
              className="form-control"
              name="fecha_nacimiento"
              value={formData.fecha_nacimiento}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Género</label><br />
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="genero"
                value="Masculino"
                checked={formData.genero === 'Masculino'}
                onChange={handleChange}
                required
              />
              <label className="form-check-label">Masculino</label>
            </div>
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="genero"
                value="Femenino"
                checked={formData.genero === 'Femenino'}
                onChange={handleChange}
              />
              <label className="form-check-label">Femenino</label>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Ciudad (Costa de Ecuador)</label>
            <select
              className="form-select"
              name="ciudad"
              value={formData.ciudad}
              onChange={handleChange}
              required
            >
              <option value="">Selecciona una ciudad</option>
              {ciudades.map(ciudad => (
                <option key={ciudad} value={ciudad}>{ciudad}</option>
              ))}
            </select>
          </div>

          <div className="d-grid gap-2 d-md-flex justify-content-md-end">
            <button type="submit" className="btn btn-success px-4">
              {formData.id ? 'Actualizar' : 'Guardar'}
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary px-4"
              onClick={handleCancel}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>

      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Personas Registradas</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead className="table-light">
                <tr>
                  <th>DNI</th>
                  <th>Nombres</th>
                  <th>Apellidos</th>
                  <th>Fecha Nac.</th>
                  <th>Género</th>
                  <th>Ciudad</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {personas.map(p => (
                  <tr key={p.id}>
                    <td>{p.dni}</td>
                    <td>{p.nombres}</td>
                    <td>{p.apellidos}</td>
                    <td>{p.fecha_nacimiento}</td>
                    <td>{p.genero}</td>
                    <td>{p.ciudad}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-warning me-1"
                        onClick={() => handleEdit(p)}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(p.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {personas.length === 0 && (
              <p className="text-center text-muted mt-3">No hay personas registradas</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonaForm;