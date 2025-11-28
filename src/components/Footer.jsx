import React from 'react'
    import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className='bg-dark-800 px-4 md:px-16 lg:px-28'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div>
                <h2 className='text-lg font-bold mb-4'>
                Sobre Nosotros
                </h2>
                <p className='text-gray-300'>
                En Global Chile TI, nos dedicamos a ofrecer soluciones tecnológicas innovadoras para impulsar el crecimiento de tu negocio.
                </p>
            </div>
            <div>
                <h2 className='text-lg font-bold mb-4'>
                Información
                </h2>
                <ul>
                    <li className='mb-2'>
                        <h3 className='text-gray-300 hover:text-white'>Telefono: +56950087681</h3>
                        <h3 className='text-gray-300 hover:text-white'>Correo de contacto: contacto@globalchileti.cl</h3>
                        <h3 className='text-gray-300 hover:text-white'>Dirección: Eulogia Sanchez 065 Comuna de Providencia</h3>
                    </li>
                </ul>
            </div>
            <div>
                <h2 className='text-lg font-bold mb-4'>
                Síguenos
                </h2>
                <ul className='flex space-x-4'>
                    <li>
                        {" "}
                        <FaFacebookF className="text-blue-500"/>{" "}
                        <a href="" className='hover:underline text-gray-300'>
                        Facebook
                        </a>
                    </li>
                    <li>
                        {" "}
                        <FaInstagram className="text-orange-500"/>{" "}
                        <a href="" className='hover:underline text-gray-300'>
                        Instagram
                        </a>
                    </li>
                    <li>
                        {" "}
                        <FaWhatsapp className="text-green-500"/>{" "}
                        <a href="" className='hover:underline text-gray-300'>
                        WhatsApp
                        </a>
                    </li>
                </ul>
            </div>
        </div>
        <div className="container px-4 mx-auto py-6 border-t border-neutral-700/80 text-sm text-center">
            &copy; {new Date().getFullYear()} Global Chile TI. Todos los derechos reservados.
        </div>
    </footer>
  )
}

export default Footer

