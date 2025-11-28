// src/components/ContactForm.jsx

import React from 'react';
import { useForm, ValidationError } from '@formspree/react';

function ContactForm() {
  const [state, handleSubmit] = useForm("mankelnv");
  
  if (state.succeeded) {
      // Mensaje de éxito con fondo gris oscuro
      return (
        <div className="max-w-lg mx-auto mt-10 p-8 bg-neutral-900 shadow-xl rounded-lg text-center border border-green-600">
          <h2 className="text-2xl font-bold text-green-400 mb-2">¡Mensaje Enviado!</h2>
          <p className="text-gray-300">Gracias por contactarnos. Te responderemos pronto.</p>
        </div>
      );
  }

  return (
    <form 
      onSubmit={handleSubmit} 
      // Contenedor principal del formulario: usa bg-gray-900 para que coincida con el fondo de la página
      // Se añade un borde sutil para definir los límites
      className="max-w-lg mx-auto mt-10 p-8 bg-neutral-900 shadow-2xl rounded-lg space-y-6 border border-gray-700"
    >
      <h2 className="text-2xl font-semibold text-white mb-4">Contáctanos</h2>

      {/* Campo de Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
          Dirección de Email
        </label>
        <input
          id="email"
          type="email" 
          name="email"
          // Inputs: Fondo bg-gray-800 (ligeramente más claro que el 900 para contraste sutil)
          // Foco y borde en rojo para mantener la paleta de color
          className="mt-1 block w-full px-4 py-2 bg-neutral-900 border border-gray-700 rounded-md shadow-sm text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600 placeholder-gray-500 transition duration-150"
          required
        />
        <ValidationError 
          prefix="Email" 
          field="email"
          className="text-red-400 text-xs mt-1"
          errors={state.errors}
        />
      </div>

      {/* Campo de Mensaje */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          rows="4"
          // Textarea: Fondo bg-gray-800
          className="mt-1 block w-full px-4 py-2 bg-neutral-900 border border-gray-700 rounded-md shadow-sm text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600 placeholder-gray-500 transition duration-150"
          required
        />
        <ValidationError 
          prefix="Message" 
          field="message"
          className="text-red-400 text-xs mt-1"
          errors={state.errors}
        />
      </div>

      {/* Botón de Enviar */}
      <div>
        <button 
          type="submit" 
          disabled={state.submitting}
          // Botón: Rojo como único elemento de color
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-900 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 focus:ring-offset-gray-900 disabled:opacity-50 transition duration-150"
        >
          {state.submitting ? 'Enviando...' : 'Enviar Mensaje'}
        </button>
      </div>
    </form>
  );
}

export default ContactForm;